import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parser
app.use(express.json());

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI features will be unavailable.");
}

// Ensure AI is available
function getAI(): GoogleGenAI {
  if (!ai) {
    throw new Error("Gemini API is not initialized. Please verify your GEMINI_API_KEY in the Secrets settings.");
  }
  return ai;
}

// 1. Endpoint: Generate Question / Quiz based on a topic
app.post("/api/study-helper/question", async (req, res) => {
  try {
    const { topic, subject } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const gemini = getAI();
    const prompt = `Akademi Giriş Sınavı (AGS) kapsamında, şu ders ve konuyla ilgili sınav düzeyinde çoktan seçmeli (5 şıklı - A, B, C, D, E) 1 adet soru hazırla.
Ders: ${subject || "AGS"}
Konu: ${topic}

Soru profesyonel, öğretici ve ÖSYM formatında olmalıdır. Çözüm açıklaması detaylı Türkçe olmalıdır.`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: {
              type: Type.STRING,
              description: "Soru metni (Türkçe).",
            },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Soru şıkları. Tam olarak 5 şık olmalı ve sırasıyla A), B), C), D), E) ile başlamalıdır.",
            },
            correctAnswer: {
              type: Type.STRING,
              description: "Sadece doğru şıkkın harfi (A, B, C, D veya E).",
            },
            explanation: {
              type: Type.STRING,
              description: "Çözümün ayrıntılı ve anlaşılır Türkçe açıklaması.",
            },
          },
          required: ["question", "options", "correctAnswer", "explanation"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text from Gemini");
    }

    const parsedData = JSON.parse(resultText.trim());
    res.json(parsedData);
  } catch (error: any) {
    console.error("Error generating question:", error);
    res.status(500).json({ error: error.message || "Failed to generate question" });
  }
});

// 2. Endpoint: Ask Study Coach
app.post("/api/study-helper/ask", async (req, res) => {
  try {
    const { question, contextTopic } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const gemini = getAI();
    let prompt = question;
    if (contextTopic) {
      prompt = `Konu: ${contextTopic}\n\nSoru: ${question}\n\nLütfen bu konuyu göz önünde bulundurarak ve Akademi Giriş Sınavı (AGS) müfredatına sadık kalarak, akademik dilde ancak anlaşılır, maddeli ve öğretici bir şekilde Türkçe cevap ver.`;
    } else {
      prompt = `${question}\n\nLütfen Akademi Giriş Sınavı (AGS) sınavlarına hazırlanan bir adaya yardımcı olacak şekilde, detaylı ve açıklayıcı Türkçe cevap ver.`;
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Sen Akademi Giriş Sınavı (AGS) için uzman bir eğitimci ve çalışma koçusun. Adaylara rehberlik ederek sorularını en güncel mevzuat ve pedagojik ilkeler ışığında yanıtlarsın. Markdown formatında, temiz başlıklar ve listeler kullanarak yanıt ver.",
      },
    });

    res.json({ answer: response.text });
  } catch (error: any) {
    console.error("Error asking coach:", error);
    res.status(500).json({ error: error.message || "Failed to communicate with coach" });
  }
});

// 3. Endpoint: Generate Personalized Program with AI
app.post("/api/study-helper/generate-program", async (req, res) => {
  try {
    const { dailyHours, focusArea, experienceLevel, studyDays } = req.body;
    const hours = dailyHours || 4;
    const focus = focusArea || "Balanced"; // "Balanced", "AGS", "Eğitim"
    const exp = experienceLevel || "Orta";
    const days = studyDays && studyDays.length > 0 ? studyDays : ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

    const gemini = getAI();
    const prompt = `Akademi Giriş Sınavı (AGS) sınavına hazırlanan bir öğrenci için haftalık çalışma programı oluştur.
Öğrencinin parametreleri:
- Günlük Çalışma Süresi: ${hours} saat (Günde ${hours * 60} dakika)
- Odak Alanı: ${focus === "Balanced" ? "Tüm AGS Konuları (Dengeli)" : focus === "AGS" ? "Sözel ve Sayısal Yetenek Odaklı" : "Eğitim Bilimleri ve Mevzuat Odaklı"}
- Seviye: ${exp}
- Çalışabileceği Günler: ${days.join(", ")}

Bu parametrelere uygun olarak her bir seçili gün için ders çalışma blokları planla. Günlük toplam çalışma süresi yaklaşık ${hours * 60} dakika olmalıdır (örneğin 2-3 ders bloğu şeklinde bölünebilir).
Sadece seçili günlere blok ata.

Syllabus Konuları (YALNIZCA bu AGS ders ve konularından bir program çıkar):
AGS konuları: Sözel Yetenek (Sözcükte Anlam, Cümlede Anlam, Anlatımın Oluşması/Paragrafta Yapı, Paragrafta Anlam, Sözel Mantık), Sayısal Yetenek (Temel Matematik, Grafik ve Tablo Yorumlama, Mantıksal Muhakeme & Sayısal Mantık Problemleri), Tarih (Osmanlı Öncesi Türk Devletleri Tarihi, Osmanlı Tarihi, Atatürk İlkeleri ve İnkılap Tarihi, Çağdaş Türk ve Dünya Tarihi), Coğrafya (Türkiye Fiziki Coğrafyası, Türkiye Beşerî ve Ekonomik Coğrafyası), Eğitim Bilimleri (Eğitim Temelleri, ÖYT, Sınıf Yönetimi, Program Okuryazarlığı, Eğitimde Ölçme ve Değerlendirme, Öğrenme Psikolojisi, Gelişim Psikolojisi, Rehberlik ve Özel Eğitim, Eğitim Teknolojileri, Türk Millî Eğitim Yapısı, Türkiye Yüzyılı Maarif Modeli), Mevzuat (T.C. Anayasası, 1739 Sayılı Kanun, 222 Sayılı Kanun, 7528 Sayılı Öğretmenlik Mesleği Kanunu).

ÖNEMLİ: Programda kesinlikle ÖABT Özel Eğitim gibi alan konuları yer almamalıdır. Sadece listelenen AGS konularından seçim yap.

JSON formatında, şu şemada bir dizi döndür:`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: {
                type: Type.STRING,
                description: "Haftanın günü (Pazartesi, Salı, Çarşamba, Perşembe, Cuma, Cumartesi, Pazar). Tam olarak bu Türkçe isimleri kullan.",
              },
              subject: {
                type: Type.STRING,
                description: "Ana ders kategorisi (örneğin: Sözel Yetenek, Sayısal Yetenek, Tarih, Coğrafya, Eğitim Bilimleri, Mevzuat).",
              },
              topic: {
                type: Type.STRING,
                description: "Çalışılacak spesifik konu başlığı (Türkçe). Müfredata uygun olmalıdır.",
              },
              durationMinutes: {
                type: Type.INTEGER,
                description: "Bu ders bloğu için çalışma süresi (dakika cinsinden, ör. 60, 90, 120).",
              },
              focusDescription: {
                type: Type.STRING,
                description: "Kısa çalışma tavsiyesi ve YouTube arama önerisi (ör. 'Gelişim Psikolojisi temel kavramlar konu anlatım videolarını izle ve 30 soru çöz').",
              },
            },
            required: ["day", "subject", "topic", "durationMinutes", "focusDescription"],
          },
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text from Gemini");
    }

    const parsedData = JSON.parse(resultText.trim());
    res.json(parsedData);
  } catch (error: any) {
    console.error("Error generating program:", error);
    res.status(500).json({ error: error.message || "Failed to generate weekly study program" });
  }
});

// Vite server integration
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
