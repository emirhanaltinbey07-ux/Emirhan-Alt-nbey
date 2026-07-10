import React, { useState, useEffect } from "react";
import { DEFAULT_TOPICS, DEFAULT_WEEKLY_PROGRAM, DEFAULT_TEST_BOOKS } from "./data";
import { Topic, StudyBlock, TestBook } from "./types";
import ProgramManager from "./components/ProgramManager";
import SyllabusTracker from "./components/SyllabusTracker";
import PomodoroTimer from "./components/PomodoroTimer";
import AiCoach from "./components/AiCoach";
import TestBookTracker from "./components/TestBookTracker";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import { 
  Calendar, 
  BookOpen, 
  Timer, 
  BrainCircuit, 
  Book, 
  BarChart2, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Flame,
  Award,
  GraduationCap
} from "lucide-react";

export default function App() {
  // --- STATE INITIALIZATION WITH LOCALSTORAGE PERSISTENCE & CLEAN AGS MIGRATION ---
  const [activeWeek, setActiveWeek] = useState<number>(() => {
    const saved = localStorage.getItem("ags_active_week");
    return saved ? parseInt(saved, 10) : 1;
  });

  const [topics, setTopics] = useState<Topic[]>(() => {
    const saved = localStorage.getItem("ags_study_topics");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hasOabt = parsed.some((t: any) => t.subject && t.subject.startsWith("ÖABT"));
        if (hasOabt) {
          return DEFAULT_TOPICS;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_TOPICS;
      }
    }
    return DEFAULT_TOPICS;
  });

  const [blocks, setBlocks] = useState<StudyBlock[]>(() => {
    const saved = localStorage.getItem("ags_study_blocks");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hasOabt = parsed.some((b: any) => b.subject && b.subject.startsWith("ÖABT"));
        const lacksWeek = parsed.some((b: any) => b.week === undefined);
        if (hasOabt || lacksWeek) {
          return DEFAULT_WEEKLY_PROGRAM;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_WEEKLY_PROGRAM;
      }
    }
    return DEFAULT_WEEKLY_PROGRAM;
  });

  const [books, setBooks] = useState<TestBook[]>(() => {
    const saved = localStorage.getItem("ags_study_books");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hasOabt = parsed.some((b: any) => b.linkedSubject && b.linkedSubject.startsWith("ÖABT"));
        if (hasOabt) {
          return DEFAULT_TEST_BOOKS;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_TEST_BOOKS;
      }
    }
    return DEFAULT_TEST_BOOKS;
  });

  const [activeTab, setActiveTab] = useState<string>("program");

  // Save changes to localStorage on state modifications
  useEffect(() => {
    localStorage.setItem("ags_active_week", activeWeek.toString());
  }, [activeWeek]);

  useEffect(() => {
    localStorage.setItem("ags_study_topics", JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    localStorage.setItem("ags_study_blocks", JSON.stringify(blocks));
  }, [blocks]);

  useEffect(() => {
    localStorage.setItem("ags_study_books", JSON.stringify(books));
  }, [books]);

  // --- SYLLABUS TOPICS ACTIONS ---
  const handleUpdateTopic = (topicId: string, updates: Partial<Topic>) => {
    setTopics((prev) =>
      prev.map((t) => (t.id === topicId ? { ...t, ...updates } : t))
    );
  };

  // --- STUDY BLOCKS ACTIONS ---
  const handleAddBlock = (newBlock: StudyBlock) => {
    setBlocks((prev) => [...prev, newBlock]);
  };

  const handleDeleteBlock = (blockId: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== blockId));
  };

  const handleUpdateBlock = (blockId: string, updates: Partial<StudyBlock>) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id !== blockId) return b;
        
        // Dynamic side-effect integration:
        // If a study block is completed and contains solved questions,
        // we automatically attribute those solved questions to the first matching topic in the syllabus!
        if (updates.completed && updates.solvedQuestions && updates.solvedQuestions > 0) {
          const solvedQs = updates.solvedQuestions;
          setTopics((prevTopics) => {
            // Find topics in the matching subject
            const matchingTopics = prevTopics.filter((t) => t.subject === b.subject);
            
            if (matchingTopics.length > 0) {
              // Try to find exact topic matching by substring, or pick first in category
              const targetTopic = matchingTopics.find((t) => 
                b.topic.toLowerCase().includes(t.name.toLowerCase()) || 
                t.name.toLowerCase().includes(b.topic.toLowerCase())
              ) || matchingTopics[0];

              return prevTopics.map((t) => {
                if (t.id === targetTopic.id) {
                  return {
                    ...t,
                    studied: true,
                    questionsSolved: Math.min(t.questionsTarget, t.questionsSolved + solvedQs)
                  };
                }
                return t;
              });
            }
            return prevTopics;
          });
        }
        return { ...b, ...updates };
      })
    );
  };

  const handleLogMinutes = (blockId: string, minutes: number) => {
    setBlocks((prev) =>
      prev.map((b) => {
        if (b.id === blockId) {
          const updatedMin = b.durationMinutes + minutes;
          return { ...b, durationMinutes: updatedMin };
        }
        return b;
      })
    );
  };

  // Generate Personalized Program via AI Call
  const handleGenerateAIProgram = async (params: {
    dailyHours: number;
    focusArea: string;
    experienceLevel: string;
    studyDays: string[];
  }) => {
    try {
      const response = await fetch("/api/study-helper/generate-program", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...params, focusArea: "AGS" }), // Force AGS on the backend
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const rawBlocks = await response.json();
      if (Array.isArray(rawBlocks)) {
        const formattedBlocks: StudyBlock[] = rawBlocks.map((b: any, index: number) => ({
          id: `ai-block-${index}-${Date.now()}`,
          week: activeWeek, // Assign specifically to active week!
          day: b.day,
          subject: b.subject,
          topic: b.topic,
          durationMinutes: b.durationMinutes || 90,
          completed: false,
          focusDescription: b.focusDescription || "Yapay zeka önerisiyle çalışın.",
        }));
        
        // Replace only active week's blocks, preserving other weeks
        setBlocks((prev) => {
          const otherWeeks = prev.filter((b) => b.week !== activeWeek);
          return [...otherWeeks, ...formattedBlocks];
        });
        alert(`Harika! Yapay zeka parametrelerinize özel, Hafta ${activeWeek} programınız başarıyla yüklendi.`);
      }
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  // Restore preset experts plan
  const handleLoadExpertPreset = () => {
    if (confirm("Mevcut programınızı sıfırlayıp ders ağırlıklarına tam uyumlu 8 Haftalık AGS Uzman Programını yüklemek istediğinize emin misiniz?")) {
      setBlocks(DEFAULT_WEEKLY_PROGRAM);
      setActiveWeek(1);
    }
  };

  // --- TEST BOOKS ACTIONS ---
  const handleAddBook = (newBook: Omit<TestBook, "id">) => {
    const book: TestBook = {
      ...newBook,
      id: "book-" + Date.now(),
    };
    setBooks((prev) => [...prev, book]);
  };

  const handleUpdateBook = (bookId: string, updates: Partial<TestBook>) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, ...updates } : b))
    );
  };

  const handleDeleteBook = (bookId: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
  };

  // Dynamic log for solved questions from AI coach
  const handleAddLog = (subject: string, solvedCount: number) => {
    setTopics((prevTopics) => {
      const matching = prevTopics.filter((t) => t.subject === subject);
      if (matching.length > 0) {
        const target = matching[0]; // Attribute to first topic in that subject
        return prevTopics.map((t) => {
          if (t.id === target.id) {
            return {
              ...t,
              questionsSolved: t.questionsSolved + solvedCount,
            };
          }
          return t;
        });
      }
      return prevTopics;
    });
  };

  // --- METRICS CALCULATION FOR HEADER BANNER ---
  const totalSolvedQuestions = topics.reduce((acc, t) => acc + t.questionsSolved, 0);
  const totalTopicsCount = topics.length;
  const studiedTopicsCount = topics.filter((t) => t.studied).length;
  const studiedPercentage = totalTopicsCount > 0 ? Math.round((studiedTopicsCount / totalTopicsCount) * 100) : 0;
  
  const activeWeekBlocks = blocks.filter((b) => b.week === activeWeek);
  const weeklyCompletionRate = activeWeekBlocks.length > 0 ? Math.round((activeWeekBlocks.filter((b) => b.completed).length / activeWeekBlocks.length) * 100) : 0;

  // Subjects list for selection
  const uniqueSubjectsList = Array.from(new Set(DEFAULT_TOPICS.map((t) => t.subject)));

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased flex flex-col font-sans" id="app-root-container">
      {/* Elegant Header */}
      <header className="bg-white border-b border-gray-100 shadow-xs sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-md shadow-indigo-100">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#1a1a1a] flex items-center gap-1.5">
                Akademi Hazırlık Paneli
              </h1>
              <p className="text-[10px] uppercase font-bold tracking-widest text-indigo-600">
                HAFTALIK KİŞİSELLEŞTİRİLMİŞ PROGRAM VE TAKİP SİSTEMİ
              </p>
            </div>
          </div>

          {/* Quick Header Stats */}
          <div className="flex gap-4 self-start md:self-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none w-full md:w-auto">
            {/* Quick Stat 1 */}
            <div className="bg-white px-3.5 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2.5 shrink-0 shadow-xs">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <div>
                <span className="text-[9px] uppercase tracking-wider text-gray-400 font-extrabold block">ÇÖZÜLEN SORU</span>
                <span className="text-xs font-bold text-[#1a1a1a]">{totalSolvedQuestions} adet</span>
              </div>
            </div>
            {/* Quick Stat 2 */}
            <div className="bg-white px-3.5 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2.5 shrink-0 shadow-xs">
              <Award className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="text-[9px] uppercase tracking-wider text-gray-400 font-extrabold block">KONU BİTİRME</span>
                <span className="text-xs font-bold text-[#1a1a1a]">%{studiedPercentage}</span>
              </div>
            </div>
            {/* Quick Stat 3 */}
            <div className="bg-white px-3.5 py-1.5 rounded-xl border border-gray-100 flex items-center gap-2.5 shrink-0 shadow-xs">
              <Clock className="w-4 h-4 text-indigo-500" />
              <div>
                <span className="text-[9px] uppercase tracking-wider text-gray-400 font-extrabold block">HAFTALIK TAMAMLANMA</span>
                <span className="text-xs font-bold text-[#1a1a1a]">%{weeklyCompletionRate}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Interactive Sidebar Navigation (Tabs) */}
        <aside className="w-full lg:w-64 shrink-0 space-y-6">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-1.5">
            <span className="text-[10px] font-extrabold text-gray-400 tracking-wider uppercase px-3 block mb-2">Çalışma Odası</span>
            
            {/* Tab 1: Programım */}
            <button
              onClick={() => setActiveTab("program")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "program"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Çalışma Programım</span>
            </button>

            {/* Tab 2: Müfredat Takibi */}
            <button
              onClick={() => setActiveTab("syllabus")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "syllabus"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Müfredat Takip Paneli</span>
            </button>

            {/* Tab 3: Pomodoro Saati */}
            <button
              onClick={() => setActiveTab("pomodoro")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "pomodoro"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Timer className="w-4 h-4 shrink-0" />
              <span>Pomodoro Odaklanma</span>
            </button>

            {/* Tab 4: Yapay Zeka Koçu */}
            <button
              onClick={() => setActiveTab("coach")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "coach"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <BrainCircuit className="w-4 h-4 shrink-0" />
              <span>AI Çalışma Koçu</span>
            </button>

            {/* Tab 5: Test Kitaplarım */}
            <button
              onClick={() => setActiveTab("books")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "books"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Book className="w-4 h-4 shrink-0" />
              <span>Test Kitaplarım</span>
            </button>

            {/* Tab 6: İstatistikler */}
            <button
              onClick={() => setActiveTab("analytics")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeTab === "analytics"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <BarChart2 className="w-4 h-4 shrink-0" />
              <span>İlerleme Grafikleri</span>
            </button>
          </div>

          {/* Motivation Box */}
          <div className="bg-indigo-950 text-white rounded-2xl p-5 shadow-xl shadow-indigo-100 relative overflow-hidden flex flex-col gap-3">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-indigo-500 rounded-full opacity-20"></div>
            <div className="flex items-center gap-1.5 text-indigo-300 font-extrabold text-[10px] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Haftalık Özet
            </div>
            <p className="text-xs leading-relaxed opacity-90 italic">
              "Büyük başarılar, her gün atılan küçük ve istikrarlı adımların eseridir. Bugün çalışacağın konular seni hedefine bir adım daha yaklaştıracak."
            </p>
          </div>
        </aside>

        {/* Right Side: Tab Panel Content Container */}
        <section className="flex-1 min-w-0">
          {activeTab === "program" && (
            <ProgramManager
              blocks={blocks}
              activeWeek={activeWeek}
              onWeekChange={setActiveWeek}
              onAddBlock={handleAddBlock}
              onUpdateBlock={handleUpdateBlock}
              onDeleteBlock={handleDeleteBlock}
              onGenerateAIProgram={handleGenerateAIProgram}
              onLoadExpertPreset={handleLoadExpertPreset}
              subjectsList={uniqueSubjectsList}
            />
          )}

          {activeTab === "syllabus" && (
            <SyllabusTracker
              topics={topics}
              onUpdateTopic={handleUpdateTopic}
            />
          )}

          {activeTab === "pomodoro" && (
            <PomodoroTimer
              activeBlocks={blocks.filter((b) => b.week === activeWeek)}
              onLogMinutes={handleLogMinutes}
            />
          )}

          {activeTab === "coach" && (
            <AiCoach
              topics={topics}
              onAddLog={handleAddLog}
            />
          )}

          {activeTab === "books" && (
            <TestBookTracker
              books={books}
              onAddBook={handleAddBook}
              onUpdateBook={handleUpdateBook}
              onDeleteBook={handleDeleteBook}
              subjects={uniqueSubjectsList}
            />
          )}

          {activeTab === "analytics" && (
            <AnalyticsDashboard
              topics={topics}
              blocks={blocks}
              books={books}
            />
          )}
        </section>

      </main>

      {/* Humble footer */}
      <footer className="bg-white text-gray-500 border-t border-gray-100 py-8 text-center text-xs mt-auto shadow-xs">
        <p className="font-semibold text-gray-700">© 2026 Akademi Giriş ve ÖABT Özel Eğitim Çalışma Portalı.</p>
        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Temiz Minimalist Tasarım • Yapay Zeka Koçu Destekli Akıllı Planlama Motoru</p>
      </footer>
    </div>
  );
}
