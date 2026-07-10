import React, { useState } from "react";
import { Topic } from "../types";
import { BrainCircuit, Send, Sparkles, HelpCircle, AlertCircle, RefreshCw, CheckCircle, XCircle, ArrowRight, X } from "lucide-react";

interface AiCoachProps {
  topics: Topic[];
  onAddLog: (subject: string, solvedCount: number) => void;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export default function AiCoach({ topics, onAddLog }: AiCoachProps) {
  const [activeSubTab, setActiveSubTab] = useState<"ask" | "quiz">("ask");

  // State for Q&A
  const [userQuestion, setUserQuestion] = useState<string>("");
  const [selectedContextTopic, setSelectedContextTopic] = useState<string>("");
  const [coachResponse, setCoachResponse] = useState<string>("");
  const [isAsking, setIsAsking] = useState<boolean>(false);

  // State for Quiz
  const [selectedQuizTopic, setSelectedQuizTopic] = useState<string>(topics[0]?.name || "");
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [quizError, setQuizError] = useState<string | null>(null);

  const handleAskCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;

    setIsAsking(true);
    setCoachResponse("");

    try {
      const response = await fetch("/api/study-helper/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userQuestion,
          contextTopic: selectedContextTopic || undefined,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setCoachResponse(data.answer);
      } else {
        setCoachResponse(`❌ Hata: ${data.error || "Yapay zeka koçu yanıt veremedi."}`);
      }
    } catch (err) {
      console.error(err);
      setCoachResponse("❌ Sunucu bağlantı hatası. Lütfen API anahtarınızın ve sunucu durumunun aktif olduğunu kontrol edin.");
    } finally {
      setIsAsking(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsGeneratingQuiz(true);
    setQuizQuestion(null);
    setSelectedOption("");
    setIsAnswerSubmitted(false);
    setFeedbackMessage("");
    setQuizError(null);

    const linkedTopicObj = topics.find((t) => t.name === selectedQuizTopic);

    try {
      const response = await fetch("/api/study-helper/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: selectedQuizTopic,
          subject: linkedTopicObj?.subject || "Genel Müfredat",
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setQuizQuestion(data);
      } else {
        setQuizError(`Soru üretilemedi: ${data.error || "Sunucu hatası"}`);
      }
    } catch (err) {
      console.error(err);
      setQuizError("Soru üretme esnasında bir ağ hatası meydana geldi.");
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleSubmitAnswer = () => {
    if (!quizQuestion || !selectedOption) return;
    
    setIsAnswerSubmitted(true);
    const correctLetter = quizQuestion.correctAnswer.trim().toUpperCase();
    const selectedLetter = selectedOption.charAt(0).toUpperCase();

    if (selectedLetter === correctLetter) {
      setFeedbackMessage("Doğru Cevap! Harika iş başardın. 🎉");
      // Add solved question to stats log
      const linkedTopicObj = topics.find((t) => t.name === selectedQuizTopic);
      onAddLog(linkedTopicObj?.subject || "Özel Eğitim (Alan Bilgisi)", 1);
    } else {
      setFeedbackMessage(`Yanlış Cevap. Doğru seçenek: ${correctLetter}`);
    }
  };

  // Simple custom markdown renderer for clean UI displaying Gemini's text responses
  const renderFormattedResponse = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    return (
      <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
        {lines.map((line, idx) => {
          // Bold markdown handling
          let formattedLine = line;
          const boldRegex = /\*\*(.*?)\*\"/g; // simplified match or correct boundary
          const standardBold = /\*\*(.*?)\*\*/g;
          
          if (line.trim().startsWith("### ")) {
            return (
              <h4 key={idx} className="text-base font-bold text-gray-900 mt-4 mb-2 flex items-center gap-1.5 border-b border-gray-100 pb-1">
                {line.replace("### ", "").replace(/\*\*/g, "")}
              </h4>
            );
          }
          if (line.trim().startsWith("## ")) {
            return (
              <h3 key={idx} className="text-lg font-extrabold text-gray-900 mt-5 mb-3 flex items-center gap-2 border-b border-gray-200 pb-2">
                {line.replace("## ", "").replace(/\*\*/g, "")}
              </h3>
            );
          }
          if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
            const cleanText = line.replace(/^[\*\-]\s+/, "");
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1">
                <li>
                  <span dangerouslySetInnerHTML={{ __html: cleanText.replace(standardBold, "<strong>$1</strong>") }} />
                </li>
              </ul>
            );
          }
          
          return (
            <p 
              key={idx} 
              className="my-1.5"
              dangerouslySetInnerHTML={{ __html: formattedLine.replace(standardBold, "<strong>$1</strong>") }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs" id="ai-coach-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-6 gap-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-indigo-600 animate-pulse" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Yapay Zeka Çalışma Koçu</h2>
            <p className="text-xs text-gray-500">Müfredata uygun test soruları çöz veya konuları koçuna sor</p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100 self-start sm:self-auto">
          <button
            onClick={() => setActiveSubTab("ask")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === "ask" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Soru Sor & Danış
          </button>
          <button
            onClick={() => setActiveSubTab("quiz")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === "quiz" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Konudan Soru Üret
          </button>
        </div>
      </div>

      {/* 1. ASK Tab */}
      {activeSubTab === "ask" && (
        <div className="space-y-6">
          <form onSubmit={handleAskCoach} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">İlgili Müfredat Konusu (Opsiyonel)</label>
                <select
                  value={selectedContextTopic}
                  onChange={(e) => setSelectedContextTopic(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="">-- Genel Hazırlık Sorusudur --</option>
                  {topics.map((t) => (
                    <option key={t.id} value={t.name}>
                      [{t.subject}] {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Hızlı Soru Kalıbı Önerileri</label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setUserQuestion("Sözel Mantık sorularında zaman kazanmak için en pratik tablo şemaları nasıldır?")}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors border border-gray-150"
                  >
                    Sözel Mantık Tablosu
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserQuestion("Uygulamalı Davranış Analizi (UDA) kapsamında pekiştirme tarifeleri ve farkları nelerdir?")}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors border border-gray-150"
                  >
                    UDA Pekiştirme
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserQuestion("Türkiye Yüzyılı Maarif Modeli'nin en kritik yapısal değişiklikleri ve temel felsefesi nedir?")}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors border border-gray-150"
                  >
                    Maarif Modeli Özeti
                  </button>
                </div>
              </div>
            </div>

            <div className="relative">
              <textarea
                placeholder="Yapay zeka çalışma koçuna bir soru sor (örn: 'Otizm tanısı olan bir çocuk için BEP hazırlarken nelere dikkat edilmelidir?')"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 pr-12 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 min-h-[100px]"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={isAsking || !userQuestion.trim()}
                className="absolute right-3 bottom-3 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 disabled:text-gray-500 transition-all shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Coach Response Display */}
          {(isAsking || coachResponse) && (
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 relative animate-fadeIn">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-800 mb-3 bg-indigo-50 px-3 py-1 rounded-full w-fit">
                <Sparkles className="w-3.5 h-3.5" />
                Çalışma Koçu Yanıtlıyor
              </div>

              {isAsking ? (
                <div className="py-8 flex flex-col items-center justify-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                  <p className="text-xs text-gray-500 font-medium">Uzman koçumuz sorunuzu analiz ediyor, lütfen bekleyin...</p>
                </div>
              ) : (
                <div className="prose max-w-none text-gray-800">
                  {renderFormattedResponse(coachResponse)}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. QUIZ Tab */}
      {activeSubTab === "quiz" && (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Test Sorusu Üretilecek Konu</label>
              <select
                value={selectedQuizTopic}
                onChange={(e) => setSelectedQuizTopic(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.name}>
                    [{t.subject}] {t.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleGenerateQuiz}
              disabled={isGeneratingQuiz}
              className="w-full md:w-auto px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-xs"
            >
              <RefreshCw className={`w-4 h-4 ${isGeneratingQuiz ? "animate-spin" : ""}`} />
              Soru Hazırla
            </button>
          </div>

          {/* Inline Quiz Error Notify */}
          {quizError && (
            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-xs text-rose-800 flex items-start gap-2 animate-slideDown relative">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h5 className="font-bold">Soru Hazırlanamadı</h5>
                <p className="mt-0.5 leading-relaxed">{quizError}</p>
              </div>
              <button onClick={() => setQuizError(null)} className="text-rose-400 hover:text-rose-700 p-1 rounded-md">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Soru üretiliyor loading paneli */}
          {isGeneratingQuiz && (
            <div className="py-12 border border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <BrainCircuit className="w-12 h-12 text-indigo-600 animate-bounce" />
                <Sparkles className="w-5 h-5 text-amber-500 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-gray-900">Gemini Sınav Sorusu Hazırlıyor...</p>
                <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                  "Unutma: Doğru çalışma yöntemi ve sistemli tekrar, sınav kazandırır!"
                </p>
              </div>
            </div>
          )}

          {/* Soru Gösterimi (ÖSYM Tasarımı) */}
          {quizQuestion && (
            <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-6 shadow-xs animate-fadeIn">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <HelpCircle className="w-4 h-4" />
                  <span className="text-xs font-bold font-mono tracking-wider uppercase">ÖSYM FORMATINDA TEST SORUSU</span>
                </div>
                <span className="text-xs font-bold bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md">
                  Konu: {selectedQuizTopic}
                </span>
              </div>

              {/* Soru Metni */}
              <p className="text-gray-900 font-semibold leading-relaxed mb-6 whitespace-pre-line text-sm md:text-base">
                {quizQuestion.question}
              </p>

              {/* Seçenekler */}
              <div className="space-y-3 mb-6">
                {quizQuestion.options.map((option) => {
                  const optionLetter = option.trim().charAt(0).toUpperCase();
                  const isSelected = selectedOption === option;
                  const isCorrect = optionLetter === quizQuestion.correctAnswer.trim().toUpperCase();

                  let buttonClass = "bg-white border-slate-200 hover:bg-slate-100 text-gray-800";
                  if (isSelected && !isAnswerSubmitted) {
                     buttonClass = "bg-indigo-50 border-indigo-500 ring-2 ring-indigo-500/20 text-indigo-950 font-medium";
                  } else if (isAnswerSubmitted) {
                    if (isCorrect) {
                      buttonClass = "bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold";
                    } else if (isSelected) {
                      buttonClass = "bg-rose-100 border-rose-500 text-rose-950 font-semibold";
                    } else {
                      buttonClass = "bg-white border-slate-200 text-gray-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={option}
                      disabled={isAnswerSubmitted}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all text-xs md:text-sm flex items-center gap-3 ${buttonClass}`}
                    >
                      <span className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                        isSelected ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"
                      }`}>
                        {optionLetter}
                      </span>
                      <span>{option.substring(3).trim() || option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Kontrol Butonu */}
              {!isAnswerSubmitted && (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={!selectedOption}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Cevabı Gönder
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {/* Geri Bildirim ve Detaylı Çözüm Açıklaması */}
              {isAnswerSubmitted && (
                <div className="space-y-4 border-t border-slate-200 pt-5 animate-slideUp">
                  <div className={`p-4 rounded-xl flex items-start gap-3 ${
                    selectedOption.trim().charAt(0).toUpperCase() === quizQuestion.correctAnswer.trim().toUpperCase()
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                      : "bg-rose-50 text-rose-800 border border-rose-100"
                  }`}>
                    {selectedOption.trim().charAt(0).toUpperCase() === quizQuestion.correctAnswer.trim().toUpperCase() ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-bold text-sm">{feedbackMessage}</h4>
                      <p className="text-xs mt-0.5 opacity-80">Doğru cevap seçeneği: <strong>{quizQuestion.correctAnswer}</strong></p>
                    </div>
                  </div>

                  {/* Çözüm Kartı */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <h5 className="font-bold text-gray-900 text-xs mb-2 uppercase flex items-center gap-1.5 text-indigo-800">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      Detaylı Soru Çözümü ve Analizi
                    </h5>
                    <p className="text-gray-700 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                      {quizQuestion.explanation}
                    </p>
                  </div>

                  {/* Sonraki Soru */}
                  <button
                    onClick={handleGenerateQuiz}
                    className="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-semibold text-xs border border-indigo-200 transition-colors"
                  >
                    Yeni Soru Hazırla
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
