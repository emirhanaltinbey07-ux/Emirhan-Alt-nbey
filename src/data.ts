import { Topic, StudyBlock, TestBook } from "./types";

export const DEFAULT_TOPICS: Topic[] = [
  // --- AGS - SÖZEL YETENEK (Toplam %18.75) ---
  { id: "ags-soz-1", name: "Sözcükte Anlam", subject: "Sözel Yetenek", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-soz-2", name: "Cümlede Anlam", subject: "Sözel Yetenek", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-soz-3", name: "Anlatımın Oluşması (Paragrafta Yapı)", subject: "Sözel Yetenek", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-soz-4", name: "Paragrafta Anlam", subject: "Sözel Yetenek", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 150 },
  { id: "ags-soz-5", name: "Sözel Mantık", subject: "Sözel Yetenek", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },

  // --- AGS - SAYISAL YETENEK (Toplam %18.75) ---
  { id: "ags-say-1", name: "Temel Matematik (Sayılar, Rasyonel Sayılar, Denklem Çözme)", subject: "Sayısal Yetenek", weight: 6.25, watched: false, studied: false, questionsSolved: 0, questionsTarget: 150 },
  { id: "ags-say-2", name: "Grafik ve Tablo Yorumlama", subject: "Sayısal Yetenek", weight: 6.25, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-say-3", name: "Mantıksal Muhakeme & Sayısal Mantık Problemleri", subject: "Sayısal Yetenek", weight: 6.25, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },

  // --- AGS - TARİH (Toplam %7.5) ---
  { id: "ags-tar-1", name: "Osmanlı Öncesi Türk Devletleri Tarihi", subject: "Tarih", weight: 1.875, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-tar-2", name: "Osmanlı Tarihi (XIII. - XX. Yüzyıl)", subject: "Tarih", weight: 1.875, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },
  { id: "ags-tar-3", name: "Atatürk İlkeleri ve İnkılap Tarihi", subject: "Tarih", weight: 1.875, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },
  { id: "ags-tar-4", name: "Çağdaş Türk ve Dünya Tarihi", subject: "Tarih", weight: 1.875, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },

  // --- AGS - COĞRAFYA (Toplam %7.5) ---
  { id: "ags-cog-1", name: "Türkiye Fiziki Coğrafyası", subject: "Coğrafya", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-cog-2", name: "Türkiye Beşerî ve Ekonomik Coğrafyası", subject: "Coğrafya", weight: 3.75, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },

  // --- AGS - EĞİTİM BİLİMLERİ (Toplam %37.5) ---
  { id: "ags-egt-1", name: "Eğitim Tarihi, Felsefi, Toplumsal, Ekonomik Temeller", subject: "Eğitim Bilimleri", weight: 3.4, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-egt-2", name: "Öğretim Yöntem ve Teknikleri (ÖYT)", subject: "Eğitim Bilimleri", weight: 4.5, watched: false, studied: false, questionsSolved: 0, questionsTarget: 150 },
  { id: "ags-egt-3", name: "Sınıf Yönetimi", subject: "Eğitim Bilimleri", weight: 3.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-egt-4", name: "Program Okuryazarlığı", subject: "Eğitim Bilimleri", weight: 3.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-egt-5", name: "Eğitimde Ölçme ve Değerlendirme", subject: "Eğitim Bilimleri", weight: 4.5, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },
  { id: "ags-egt-6", name: "Öğrenme Psikolojisi", subject: "Eğitim Bilimleri", weight: 4.5, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },
  { id: "ags-egt-7", name: "Gelişim Psikolojisi", subject: "Eğitim Bilimleri", weight: 4.5, watched: false, studied: false, questionsSolved: 0, questionsTarget: 120 },
  { id: "ags-egt-8", name: "Rehberlik ve Özel Eğitim", subject: "Eğitim Bilimleri", weight: 4.5, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-egt-9", name: "Eğitim ve Öğretim Teknolojileri", subject: "Eğitim Bilimleri", weight: 2.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-egt-10", name: "Türk Millî Eğitim Sisteminin Genel Yapısı", subject: "Eğitim Bilimleri", weight: 1.6, watched: false, studied: false, questionsSolved: 0, questionsTarget: 60 },
  { id: "ags-egt-11", name: "Türkiye Yüzyılı Maarif Modeli", subject: "Eğitim Bilimleri", weight: 2.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },

  // --- AGS - MEVZUAT (Toplam %10) ---
  { id: "ags-mev-1", name: "T.C. Anayasası ve İnsan Hakları Hukuku", subject: "Mevzuat", weight: 4.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 },
  { id: "ags-mev-2", name: "1739 Sayılı Millî Eğitim Temel Kanunu", subject: "Mevzuat", weight: 2.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-mev-3", name: "222 Sayılı İlköğretim ve Eğitim Kanunu", subject: "Mevzuat", weight: 2.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 80 },
  { id: "ags-mev-4", name: "7528 Sayılı Öğretmenlik Mesleği Kanunu", subject: "Mevzuat", weight: 2.0, watched: false, studied: false, questionsSolved: 0, questionsTarget: 100 }
];

export const DEFAULT_WEEKLY_PROGRAM: StudyBlock[] = [
  // ==================== HAFTA 1: GİRİŞ VE TEMEL KAVRAMLAR ====================
  {
    id: "w1-b1",
    week: 1,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Sözcükte Anlam",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Sözcükte gerçek, mecaz, yan anlam ve söz öbekleri konusunu YouTube'dan dinle ve 30 soru çöz."
  },
  {
    id: "w1-b2",
    week: 1,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Eğitim Tarihi, Felsefi, Toplumsal, Ekonomik Temeller",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Eğitimin felsefi akımları ve sosyolojik temellerine çalış, kavramsal özet çıkart."
  },
  {
    id: "w1-b3",
    week: 1,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Temel Matematik (Temel Sayılar & Sayı Kümeleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Rakam, tam sayı, doğal sayı kümeleri ve tek/çift sayı kurallarını çalışıp soru pratik yap."
  },
  {
    id: "w1-b4",
    week: 1,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Osmanlı Öncesi Türk Devletleri Tarihi",
    durationMinutes: 90,
    completed: false,
    focusDescription: "İlk Türk devletlerinde kültür-medeniyet, devlet yönetimi ve ikili teşkilat konularına yoğunlaş."
  },
  {
    id: "w1-b5",
    week: 1,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Fiziki Coğrafyası (Yeryüzü Şekilleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Türkiye'nin dağları, ovaları ve platolarını harita üzerinden çalışarak dilsiz harita pratiği yap."
  },
  {
    id: "w1-b6",
    week: 1,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "T.C. Anayasası ve İnsan Hakları Hukuku",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Anayasa hukukunun temel ilkeleri, devlet organları ve temel hak/hürriyetler başlıklarını incele."
  },
  {
    id: "w1-b7",
    week: 1,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "Eğitim Temelleri Soru Çözümü",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Hafta içinde çalıştığın Eğitim Bilimleri konularından en az 50 adet test sorusu çöz."
  },
  {
    id: "w1-b8",
    week: 1,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "Haftanın tüm derslerini hızlıca gözden geçir, yanlış yaptığın konuları tekrar edip 80 soru çöz."
  },

  // ==================== HAFTA 2: ANLAM BİLGİSİ VE ANALİZ ====================
  {
    id: "w2-b1",
    week: 2,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Cümlede Anlam",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Cümlede öznel-nesnel, neden-sonuç, amaç-sonuç ve örtülü anlam ilişkilerini çalış ve test çöz."
  },
  {
    id: "w2-b2",
    week: 2,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Gelişim Psikolojisi (Temel İlkeler)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Gelişimin ilkeleri ve gelişim görevleri (Havighurst) konularına odaklan, şema çizerek çalış."
  },
  {
    id: "w2-b3",
    week: 2,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Temel Matematik (Bölme-Bölünebilme & OBEB-OKEK)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Bölünebilme kuralları ve periyodik tekrar eden OBEB-OKEK problemlerini kavrayıp 40 soru çöz."
  },
  {
    id: "w2-b4",
    week: 2,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Osmanlı Tarihi (Kuruluş ve Yükselme Dönemleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Osmanlı Devleti'nin genişleme politikası, tımar sistemi ve teşkilat yapısına dikkat ederek çalış."
  },
  {
    id: "w2-b5",
    week: 2,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Fiziki Coğrafyası (İklim ve Toprak)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Türkiye'yi etkileyen basınç merkezleri, rüzgarlar ve toprak tiplerini karşılaştırmalı öğren."
  },
  {
    id: "w2-b6",
    week: 2,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "T.C. Anayasası ve Yasama-Yürütme-Yargı",
    durationMinutes: 90,
    completed: false,
    focusDescription: "TBMM'nin görevleri, kanun yapım süreçleri ve Cumhurbaşkanlığı kararnamelerini derinlemesine çalış."
  },
  {
    id: "w2-b7",
    week: 2,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "Gelişim Psikolojisi Bilişsel Gelişim",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Piaget'nin bilişsel gelişim dönemleri ve kavramlarını (özümseme, uyum sağlama vb.) çalışıp soru çöz."
  },
  {
    id: "w2-b8",
    week: 2,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "2. haftanın konularından karma soru çözümü yap, eksik hissettiğin kısımları defterden oku."
  },

  // ==================== HAFTA 3: YAPILAR VE PSİKOLOJİSİ ====================
  {
    id: "w3-b1",
    week: 3,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Anlatımın Oluşması (Paragrafta Yapı)",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Paragrafı ikiye bölme, akışı bozan cümleyi bulma ve cümle yerleştirme tekniklerine odaklan."
  },
  {
    id: "w3-b2",
    week: 3,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Öğrenme Psikolojisi (Klasik Koşullanma)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Koşullanma ilkeleri (bitişiklik, habercilik, sönme, kendiliğinden geri gelme) örnek senaryolarla çalış."
  },
  {
    id: "w3-b3",
    week: 3,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Temel Matematik (Birinci Dereceden Denklemler ve Basit Eşitsizlikler)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Bilinmeyenli denklemler ve aralık kavramları ile mutlak değer kurallarını çalış ve pratik yap."
  },
  {
    id: "w3-b4",
    week: 3,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Osmanlı Tarihi (Duraklama, Gerileme, Dağılma Dönemleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Islahat hareketleri, Lale Devri yenilikleri ve Tanzimat / Islahat Fermanlarının maddelerini incele."
  },
  {
    id: "w3-b5",
    week: 3,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Beşerî Coğrafyası (Nüfus ve Yerleşme)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Türkiye'de nüfusun dağılışı, göç türleri ve yerleşme tiplerine (köy altı yerleşmeleri vb.) çalış."
  },
  {
    id: "w3-b6",
    week: 3,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "1739 Sayılı Millî Eğitim Temel Kanunu",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Türk Millî Eğitiminin temel ilkelerini (Genellik, Fırsat Eşitliği, Yöneltme, Süreklilik vb.) ezberle."
  },
  {
    id: "w3-b7",
    week: 3,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "Öğrenme Psikolojisi (Edimsel Koşullanma)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Pekiştireç türleri, pekiştirme tarifeleri ve ceza kavramlarını karşılaştırmalı tabloyla çalış."
  },
  {
    id: "w3-b8",
    week: 3,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "3. haftanın tüm konularının üzerinden geç, 100 soru çözerek pratik yap."
  },

  // ==================== HAFTA 4: PARAGRAF VE METODOLOJİ ====================
  {
    id: "w4-b1",
    week: 4,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Paragrafta Anlam (Ana Düşünce & Yardımcı Düşünceler)",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Paragraftan çıkarılabilecek veya çıkarılamayacak yargıları bulma soru tiplerinden 40 adet çöz."
  },
  {
    id: "w4-b2",
    week: 4,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Öğretim Yöntem ve Teknikleri (ÖYT - Öğretim İlkeleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Aktivite, yakından uzağa, somuttan soyuta, hayatilik ve ekonomiklik gibi 18 temel ilkeyi kavra."
  },
  {
    id: "w4-b3",
    week: 4,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Temel Matematik (Oran-Orantı ve Temel Problemler)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Doğru ve ters orantı kuralları ile sayı, kesir, yaş problemlerine giriş yapıp 50 soru çöz."
  },
  {
    id: "w4-b4",
    week: 4,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Atatürk İlkeleri ve İnkılap Tarihi (XX. Yüzyıl Başlarında Osmanlı)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Trablusgarp, Balkan Savaşları ve I. Dünya Savaşı'nın neden ve sonuçları ile cepheleri çalış."
  },
  {
    id: "w4-b5",
    week: 4,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Ekonomik Coğrafyası (Tarım ve Hayvancılık)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Tarım ürünlerinin yetişme koşulları ve hayvancılık faaliyetlerinin coğrafi dağılımını incele."
  },
  {
    id: "w4-b6",
    week: 4,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "222 Sayılı İlköğretim ve Eğitim Kanunu",
    durationMinutes: 90,
    completed: false,
    focusDescription: "İlköğretim kurumları, mecburi öğrenim çağı, kayıt-kabul süreçleri ve gelir kaynaklarını çalış."
  },
  {
    id: "w4-b7",
    week: 4,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "ÖYT (Öğretim Kuram ve Modelleri)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Tam öğrenme, işbirlikli öğrenme, probleme dayalı öğrenme ve yapılandırmacılık modellerini karşılaştır."
  },
  {
    id: "w4-b8",
    week: 4,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "Yarı yolu tamamladın! 4. haftaya kadar olan tüm konuları hızlıca tarayarak 120 soru çöz."
  },

  // ==================== HAFTA 5: VERİ VE ÖĞRETİM STRATEJİLERİ ====================
  {
    id: "w5-b1",
    week: 5,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Paragrafta Anlatım Biçimleri ve Düşünceyi Geliştirme Yolları",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Açıklama, tartışma, öyküleme, betimleme ile benzetme, sayısal verilerden yararlanma farklarını öğren."
  },
  {
    id: "w5-b2",
    week: 5,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Öğretim Yöntem ve Teknikleri (ÖYT - Temel Teknikler)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Beyin fırtınası, altı şapkalı düşünme, istasyon, münazara ve konuşma halkası tekniklerine çalış."
  },
  {
    id: "w5-b3",
    week: 5,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Grafik ve Tablo Yorumlama",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Çizgi, sütun, daire grafiklerini birbirine dönüştürme ve yorumlama soru kalıplarını çöz."
  },
  {
    id: "w5-b4",
    week: 5,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Atatürk İlkeleri ve İnkılap Tarihi (Milli Mücadele Dönemi)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Kongreler Dönemi, Amasya Genelgesi, Erzurum ve Sivas Kongreleri kararlarını ve önemini ezberle."
  },
  {
    id: "w5-b5",
    week: 5,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Ekonomik Coğrafyası (Madenler ve Enerji Kaynakları)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Demir, bakır, boksit, bor gibi madenlerin çıkarım ve işleme tesislerini haritadan çalış."
  },
  {
    id: "w5-b6",
    week: 5,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "7528 Sayılı Öğretmenlik Mesleği Kanunu",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Öğretmenlik kariyer basamakları (uzman/başöğretmen), haklar, ödevler ve hizmet içi eğitim esaslarını incele."
  },
  {
    id: "w5-b7",
    week: 5,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "ÖYT Karma Soru Çözümü",
    durationMinutes: 90,
    completed: false,
    focusDescription: "ÖYT konusu çok soru getiriyor. En az 60 soruluk özel bir ÖYT testi çözüp yanlışlarını analiz et."
  },
  {
    id: "w5-b8",
    week: 5,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "Haftalık ders özetlerini oku, özellikle 7528 sayılı kanunu tekrar et ve 100 soru çöz."
  },

  // ==================== HAFTA 6: MANTIK VE PLANLAMA ====================
  {
    id: "w6-b1",
    week: 6,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Sözel Mantık (Sıralama ve Tablolama)",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Doğrusal sıralama, çok boyutlu sıralama soruları için şablon tablo kurma tekniklerini öğren."
  },
  {
    id: "w6-b2",
    week: 6,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Sınıf Yönetimi (Temel Boyutlar)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Sınıf yönetiminin boyutları, kurallar, öğretmen liderlik tipleri ve disiplin modellerine çalış."
  },
  {
    id: "w6-b3",
    week: 6,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Mantıksal Muhakeme & Sayısal Mantık",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Şekil yeteneği, sayı dizileri kuralları ve sözel yönergeye göre matematiksel işlem yapma sorularını çöz."
  },
  {
    id: "w6-b4",
    week: 6,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Atatürk İlkeleri ve İnkılap Tarihi (Muharebeler ve Antlaşmalar)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "I. İnönü, II. İnönü, Sakarya, Büyük Taarruz ile Mudanya ve Lozan Antlaşmalarının sonuçlarını karşılaştır."
  },
  {
    id: "w6-b5",
    week: 6,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Türkiye Ekonomik Coğrafyası (Sanayi, Ticaret, Ulaşım ve Turizm)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Türkiye'deki sanayi kollarının ham maddeye yakınlık ilişkisini ve turizm bölgelerini öğren."
  },
  {
    id: "w6-b6",
    week: 6,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "Genel Mevzuat Özeti ve Soru Pratiği",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Şu ana kadar çalıştığın Anayasa, 1739, 222 ve 7528 Sayılı Kanunlardan karma 50 adet soru çöz."
  },
  {
    id: "w6-b7",
    week: 6,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "Program Okuryazarlığı",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Eğitim programı öğeleri (hedef, içerik, eğitim durumları, sınama durumları) ve program türlerini çalış."
  },
  {
    id: "w6-b8",
    week: 6,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "Sözel Mantık ve Sayısal Mantık seanslarını birleştirerek 40 adet karma mantık sorusu çöz."
  },

  // ==================== HAFTA 7: ÖLÇME VE ÇAĞDAŞ BİLGİLER ====================
  {
    id: "w7-b1",
    week: 7,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Sözel Mantık (Karma Pratik)",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Çıkmış sözel mantık sorularının benzerlerini süre tutarak çözmeye çalış."
  },
  {
    id: "w7-b2",
    week: 7,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Eğitimde Ölçme ve Değerlendirme (Temel Kavramlar)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Ölçme, ölçüt, değerlendirme kavramları ile doğrudan/dolaylı ölçme farklarını öğren."
  },
  {
    id: "w7-b3",
    week: 7,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Grafik ve Mantık Karma Soru Çözümü",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Matematik, grafik okuma ve mantıksal muhakeme konularından 45 adet karma soru pratik et."
  },
  {
    id: "w7-b4",
    week: 7,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Çağdaş Türk ve Dünya Tarihi",
    durationMinutes: 90,
    completed: false,
    focusDescription: "İki savaş arası dönem gelişmeler, II. Dünya Savaşı, Soğuk Savaş ve Yumuşama dönemlerini çalış."
  },
  {
    id: "w7-b5",
    week: 7,
    day: "Perşembe",
    subject: "Coğrafya",
    topic: "Coğrafya Genel Tekrar ve Sınav Provası",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Coğrafya tüm konularından karma soru bankalarından 60 soru çözüp yanlışları haritadan düzelt."
  },
  {
    id: "w7-b6",
    week: 7,
    day: "Cuma",
    subject: "Mevzuat",
    topic: "Tüm Kanunlar & Anayasa Revizyonu",
    durationMinutes: 90,
    completed: false,
    focusDescription: "4 temel kanunu ve Anayasa başlıklarını son kez hızlıca tarayarak 50 soru çöz."
  },
  {
    id: "w7-b7",
    week: 7,
    day: "Cumartesi",
    subject: "Eğitim Bilimleri",
    topic: "Ölçme ve Değerlendirme (Ölçme Araçları & İstatistik)",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Güvenirlik, geçerlik, kullanışlılık ile madde analizleri (güçlük, ayırt edicilik) çalış."
  },
  {
    id: "w7-b8",
    week: 7,
    day: "Pazar",
    topic: "Haftalık Tekrar & Soru Çözümü",
    subject: "Haftalık Değerlendirme",
    durationMinutes: 120,
    completed: false,
    focusDescription: "Sınav provası öncesi tüm ders notlarını gözden geçir, 120 karma soru çöz."
  },

  // ==================== HAFTA 8: GENEL TEKRAR VE MAARİF MODELİ ====================
  {
    id: "w8-b1",
    week: 8,
    day: "Pazartesi",
    subject: "Sözel Yetenek",
    topic: "Sözel Yetenek Genel Sınav Provası",
    durationMinutes: 60,
    completed: false,
    focusDescription: "Anlam bilgisi ve mantık içeren 30 soruluk karma testleri süre sınırıyla çöz."
  },
  {
    id: "w8-b2",
    week: 8,
    day: "Pazartesi",
    subject: "Eğitim Bilimleri",
    topic: "Rehberlik ve Özel Eğitim",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Rehberlik türleri, ilkeleri, özel eğitim süreçleri (RAM, kaynaştırma, BEP süreçleri) çalış."
  },
  {
    id: "w8-b3",
    week: 8,
    day: "Salı",
    subject: "Sayısal Yetenek",
    topic: "Sayısal Yetenek Genel Sınav Provası",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Matematik ve mantık karma sınav düzeyinde testleri çözüp zaman kontrolü yap."
  },
  {
    id: "w8-b4",
    week: 8,
    day: "Çarşamba",
    subject: "Tarih",
    topic: "Atatürk İlkeleri, İnkılaplar ve Çağdaş Tarih Genel Tekrar",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Atatürk ilkeleri ve inkılapların eşleşmeleri, çağdaş dünya tarihi önemli bilgileri tekrar et."
  },
  {
    id: "w8-b5",
    week: 8,
    day: "Perşembe",
    subject: "Eğitim Bilimleri",
    topic: "Eğitim ve Öğretim Teknolojileri & Türk Millî Eğitim Yapısı",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Teknoloji entegrasyonu modelleri (SAMR, TPAB) ve bakanlık merkez/taşra teşkilatı şemasını çalış."
  },
  {
    id: "w8-b6",
    week: 8,
    day: "Cuma",
    subject: "Eğitim Bilimleri",
    topic: "Türkiye Yüzyılı Maarif Modeli",
    durationMinutes: 90,
    completed: false,
    focusDescription: "Yeni müfredatın felsefesi, öğrenci profili, beceriler çerçevesi ve ölçme yaklaşımını ezberle."
  },
  {
    id: "w8-b7",
    week: 8,
    day: "Cumartesi",
    subject: "AGS Deneme Sınavı",
    topic: "Genel Prova Deneme",
    durationMinutes: 150,
    completed: false,
    focusDescription: "Süre tutarak gerçekçi bir Akademi Giriş Sınavı genel denemesi çöz, yanlışlarını çıkar."
  },
  {
    id: "w8-b8",
    week: 8,
    day: "Pazar",
    topic: "Analiz & Son Hazırlıklar",
    subject: "Final Değerlendirmesi",
    durationMinutes: 120,
    completed: false,
    focusDescription: "8 haftalık maraton bitti! Tüm yanlış yaptığın konuların listesini çıkar ve son tekrarlarını yap."
  }
];

export const DEFAULT_TEST_BOOKS: TestBook[] = [
  { id: "tb-1", name: "AGS Eğitim Bilimleri Soru Bankası", publisher: "Pegem Akademi", linkedSubject: "Eğitim Bilimleri", totalTests: 50, completedTests: 0 },
  { id: "tb-2", name: "AGS Sayısal & Sözel Yetenek Soru Bankası", publisher: "Hoca Kafası", linkedSubject: "Sayısal Yetenek", totalTests: 35, completedTests: 0 },
  { id: "tb-3", name: "AGS Coğrafya Tamamı Çözümlü Soru Bankası", publisher: "Yargı Yayınları", linkedSubject: "Coğrafya", totalTests: 25, completedTests: 0 },
  { id: "tb-4", name: "AGS Tarih Soru Bankası", publisher: "Pegem Akademi", linkedSubject: "Tarih", totalTests: 35, completedTests: 0 },
  { id: "tb-5", name: "Mevzuat ve Güncel Bilgiler Cep Kitabı", publisher: "Yediiklim Yayınları", linkedSubject: "Mevzuat", totalTests: 20, completedTests: 0 }
];
