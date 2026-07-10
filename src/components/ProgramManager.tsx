import React, { useState, useEffect } from "react";
import { StudyBlock } from "../types";
import { Calendar, CheckSquare, Edit, Trash, Plus, Sparkles, RefreshCw, Star, Info, ListTodo, Clock, BookOpen, AlertTriangle, Target, Trophy } from "lucide-react";

interface ProgramManagerProps {
  blocks: StudyBlock[];
  activeWeek: number;
  onWeekChange: (week: number) => void;
  onAddBlock: (block: StudyBlock) => void;
  onUpdateBlock: (blockId: string, updates: Partial<StudyBlock>) => void;
  onDeleteBlock: (blockId: string) => void;
  onGenerateAIProgram: (params: { dailyHours: number; focusArea: string; experienceLevel: string; studyDays: string[] }) => Promise<void>;
  onLoadExpertPreset: () => void;
  subjectsList: string[];
}

export default function ProgramManager({
  blocks,
  activeWeek,
  onWeekChange,
  onAddBlock,
  onUpdateBlock,
  onDeleteBlock,
  onGenerateAIProgram,
  onLoadExpertPreset,
  subjectsList,
}: ProgramManagerProps) {
  // Days of the week list
  const daysOfWeek = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  const weeks = [1, 2, 3, 4, 5, 6, 7, 8];

  // Weekly target hours dictionary state with localStorage persistence
  const [weeklyTargetHours, setWeeklyTargetHours] = useState<{ [week: number]: number }>(() => {
    const saved = localStorage.getItem("ags_weekly_targets");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // use default below
      }
    }
    return { 1: 15, 2: 15, 3: 15, 4: 15, 5: 15, 6: 15, 7: 15, 8: 15 };
  });

  // Save weekly targets to localStorage
  useEffect(() => {
    localStorage.setItem("ags_weekly_targets", JSON.stringify(weeklyTargetHours));
  }, [weeklyTargetHours]);

  // Selected filters/day
  const [selectedDayFilter, setSelectedDayFilter] = useState<string>("Hepsi");

  // State for block Completion Modal
  const [completingBlock, setCompletingBlock] = useState<StudyBlock | null>(null);
  const [solvedCount, setSolvedCount] = useState<number>(30);
  const [rating, setRating] = useState<number>(5);
  const [notes, setNotes] = useState<string>("");

  // State for Manual Add Block Form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDay, setNewDay] = useState("Pazartesi");
  const [newSubject, setNewSubject] = useState(subjectsList[0] || "Eğitim Bilimleri");
  const [newTopic, setNewTopic] = useState("");
  const [newDuration, setNewDuration] = useState(90);
  const [newFocusDesc, setNewFocusDesc] = useState("");

  // State for AI Generator Options
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [aiHours, setAiHours] = useState(4);
  const [aiFocus, setAiFocus] = useState("Balanced"); // "Balanced" | "AGS" | "Eğitim"
  const [aiExp, setAiExp] = useState("Orta");
  const [aiDays, setAiDays] = useState<string[]>(daysOfWeek);
  const [isGenerating, setIsGenerating] = useState(false);

  // Toggle selected day for AI program
  const handleToggleAiDay = (day: string) => {
    if (aiDays.includes(day)) {
      setAiDays(aiDays.filter((d) => d !== day));
    } else {
      setAiDays([...aiDays, day]);
    }
  };

  // Run AI generator
  const handleTriggerAiGenerator = async () => {
    if (aiDays.length === 0) {
      alert("Lütfen ders çalışabileceğiniz en az bir gün seçin.");
      return;
    }
    setIsGenerating(true);
    try {
      await onGenerateAIProgram({
        dailyHours: aiHours,
        focusArea: aiFocus,
        experienceLevel: aiExp,
        studyDays: aiDays,
      });
      setShowAiSettings(false);
    } catch (e) {
      console.error(e);
      alert("AI Programı oluşturulurken bir hata oluştu. Lütfen sunucunun ve API anahtarının doğru ayarlandığından emin olun.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Log completion of study block
  const handleOpenCompleteModal = (block: StudyBlock) => {
    setCompletingBlock(block);
    setSolvedCount(30);
    setRating(5);
    setNotes("");
  };

  const handleSaveCompletion = () => {
    if (!completingBlock) return;
    onUpdateBlock(completingBlock.id, {
      completed: true,
      solvedQuestions: solvedCount,
      rating: rating,
      notes: notes,
    });
    setCompletingBlock(null);
  };

  // Manual study block submit
  const handleAddManualBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) return;

    onAddBlock({
      id: "manual-" + Date.now(),
      week: activeWeek,
      day: newDay,
      subject: newSubject,
      topic: newTopic,
      durationMinutes: newDuration,
      completed: false,
      focusDescription: newFocusDesc || "Kendi belirlediğiniz çalışma seansı.",
    });

    setNewTopic("");
    setNewFocusDesc("");
    setShowAddForm(false);
  };

  // Filter blocks based on selected week
  const weekBlocks = blocks.filter((b) => b.week === activeWeek);

  // Weekly Target & Progress Calculations
  const totalPlannedMinutes = weekBlocks.reduce((acc, b) => acc + b.durationMinutes, 0);
  const completedMinutes = weekBlocks.filter((b) => b.completed).reduce((acc, b) => acc + b.durationMinutes, 0);
  const totalPlannedHours = parseFloat((totalPlannedMinutes / 60).toFixed(1));
  const completedHours = parseFloat((completedMinutes / 60).toFixed(1));
  const targetHours = weeklyTargetHours[activeWeek] || 15;
  const progressPercent = targetHours > 0 ? Math.min(100, Math.round((completedHours / targetHours) * 100)) : 0;

  // Let the user adjust the target hours for the active week
  const handleUpdateTargetHours = (newTarget: number) => {
    if (newTarget < 1) return;
    setWeeklyTargetHours((prev) => ({
      ...prev,
      [activeWeek]: newTarget,
    }));
  };

  // Filter blocks based on selected day tab
  const displayedBlocks = weekBlocks.filter((b) => selectedDayFilter === "Hepsi" || b.day === selectedDayFilter);

  // Group blocks by day of the week for easy reading
  const groupedBlocks: { [key: string]: StudyBlock[] } = {};
  daysOfWeek.forEach((day) => {
    groupedBlocks[day] = weekBlocks.filter((b) => b.day === day);
  });

  return (
    <div className="space-y-6" id="program-manager-section">
      {/* 8-Week Navigation Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <ListTodo className="w-4 h-4 text-indigo-600" />
            8 Haftalık AGS Yol Haritası (Haftalık Program Seçimi)
          </span>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-bold uppercase">
            Haftalık Odaklı İlerleme
          </span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {weeks.map((w) => {
            const isActive = activeWeek === w;
            const wBlocks = blocks.filter((b) => b.week === w);
            const total = wBlocks.length;
            const completed = wBlocks.filter((b) => b.completed).length;
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
            
            return (
              <button
                key={w}
                onClick={() => onWeekChange(w)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between gap-2 group relative overflow-hidden ${
                  isActive
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100"
                    : "bg-gray-50/50 hover:bg-gray-50 border-gray-100 text-gray-800"
                }`}
              >
                <div>
                  <span className={`text-[10px] font-extrabold block uppercase tracking-wider ${isActive ? "text-indigo-200" : "text-gray-400"}`}>
                    Hafta {w}
                  </span>
                  <span className="text-xs font-black truncate block mt-0.5">
                    {w === 1 && "Başlangıç"}
                    {w === 2 && "Gelişim"}
                    {w === 3 && "Koşullanma"}
                    {w === 4 && "Metotlar"}
                    {w === 5 && "Teknikler"}
                    {w === 6 && "Yönetim"}
                    {w === 7 && "Ölçme"}
                    {w === 8 && "Denemeler"}
                  </span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className={isActive ? "text-indigo-200" : "text-gray-400"}>
                      {completed}/{total} Ders
                    </span>
                    <span className={isActive ? "text-white" : "text-indigo-600"}>
                      %{percentage}
                    </span>
                  </div>
                  <div className={`w-full h-1 rounded-full overflow-hidden ${isActive ? "bg-indigo-700" : "bg-gray-200"}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${isActive ? "bg-white" : "bg-indigo-600"}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Haftalık Çalışma Hedefi ve İlerleme Çubuğu */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">
                Hafta {activeWeek} Çalışma Hedefi & İlerlemesi
              </h3>
              <p className="text-[11px] text-gray-400 font-medium">
                Sınav hazırlık hedefinize ulaşmak için haftalık çalışmanızı takip edin
              </p>
            </div>
          </div>

          {/* Goal Editor Controls */}
          <div className="flex items-center gap-3 bg-gray-50 p-1.5 rounded-xl border border-gray-100 self-start sm:self-auto">
            <span className="text-xs font-bold text-gray-500 pl-2">Hedef Süre:</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleUpdateTargetHours(targetHours - 1)}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 flex items-center justify-center transition-colors"
                title="Hedefi Azalt"
              >
                -
              </button>
              <span className="min-w-[48px] text-center text-xs font-extrabold text-indigo-950">
                {targetHours} Saat
              </span>
              <button
                type="button"
                onClick={() => handleUpdateTargetHours(targetHours + 1)}
                className="w-7 h-7 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 flex items-center justify-center transition-colors"
                title="Hedefi Artır"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Bento Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-gray-50/60 p-4 rounded-xl border border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Tamamlanan Süre</span>
              <span className="text-base font-black text-gray-900">{completedHours} Saat</span>
            </div>
          </div>

          <div className="bg-gray-50/60 p-4 rounded-xl border border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Planlanan Toplam</span>
              <span className="text-base font-black text-gray-900">{totalPlannedHours} Saat</span>
            </div>
          </div>

          <div className="bg-gray-50/60 p-4 rounded-xl border border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Hedefe Ulaşma Oranı</span>
              <span className="text-base font-black text-gray-900">%{progressPercent}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Bar with Target Line */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-gray-500">Haftalık İlerleme Barı</span>
            <span className="font-black text-indigo-600">
              {completedHours} saat / {targetHours} saat
            </span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden relative border border-gray-200/50">
            <div
              className={`h-full rounded-full transition-all duration-500 relative ${
                progressPercent >= 100
                  ? "bg-emerald-500"
                  : progressPercent >= 75
                  ? "bg-indigo-500"
                  : progressPercent >= 40
                  ? "bg-amber-500"
                  : "bg-rose-500"
              }`}
              style={{ width: `${progressPercent}%` }}
            >
              {/* Animated subtle stripe effect */}
              <div className="absolute inset-0 bg-linear-to-r from-white/10 to-transparent bg-[size:20px_20px] animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Interactive feedback / motivation message based on achievement */}
        <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${
          progressPercent >= 100
            ? "bg-emerald-50/40 border-emerald-100 text-emerald-800"
            : progressPercent >= 50
            ? "bg-indigo-50/40 border-indigo-100 text-indigo-800"
            : "bg-amber-50/40 border-amber-100 text-amber-800"
        }`}>
          <div className="mt-0.5">
            {progressPercent >= 100 ? (
              <Trophy className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Info className="w-4 h-4 text-indigo-500 shrink-0" />
            )}
          </div>
          <p className="text-xs font-semibold leading-relaxed">
            {progressPercent === 0 && (
              "Haftaya harika bir başlangıç yapmaya ne dersiniz? İlk ders seansını tamamlayarak hedefinize giden yolu açın! 🎯"
            )}
            {progressPercent > 0 && progressPercent < 50 && (
              `Adım adım ilerliyorsunuz! Bu hafta ${completedHours} saat çalıştınız. Hedefinize ulaşmak için ${parseFloat((targetHours - completedHours).toFixed(1))} saat daha çalışmanız gerekiyor. Gayretinizi tebrik ederiz! 🚀`
            )}
            {progressPercent >= 50 && progressPercent < 100 && (
              `Harika gidiyorsunuz, hedefin yarısını başarıyla aştınız! Geriye sadece ${parseFloat((targetHours - completedHours).toFixed(1))} saat kaldı. Tempoyu koruyun! 🔥`
            )}
            {progressPercent >= 100 && (
              "Mükemmel! Bu haftaki çalışma saati hedefinizi tamamen gerçekleştirdiniz! AGS maratonunda bu disiplin sizi zirveye taşıyacak. Başarılarınızın devamını dileriz! 🏆🎉"
            )}
          </p>
        </div>
      </div>

      {/* Top Banner Options */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600 animate-pulse" />
            Haftalık Ders Çalışma Programı
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Mevcut derslerinizi planlayın, yapay zekayla özelleştirin ve günlük ilerlemenizi kaydedin.
          </p>
        </div>

        <div className="flex gap-2">
          {/* AI Generator Toggle */}
          <button
            onClick={() => setShowAiSettings(!showAiSettings)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            AI ile Program Oluştur
          </button>

          {/* Load Expert Preset */}
          <button
            onClick={onLoadExpertPreset}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all border border-gray-200"
            title="Özel Eğitim ve AGS sınav ağırlıklarına uygun uzman programını yükle"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            Uzman Programı Yükle
          </button>
        </div>
      </div>

      {/* AI Generator Settings Drawer */}
      {showAiSettings && (
        <div className="bg-gradient-to-b from-indigo-50/40 to-white rounded-2xl p-6 border border-indigo-100 shadow-xs space-y-4 animate-slideDown">
          <div className="flex items-center gap-2 border-b border-indigo-100 pb-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-indigo-950 text-sm uppercase">Yapay Zeka Çalışma Programı Tasarımcısı</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Daily Hours select */}
            <div>
              <label className="block text-[10px] font-bold text-indigo-800 uppercase mb-1">Günlük Çalışma Hedefi</label>
              <select
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={aiHours}
                onChange={(e) => setAiHours(parseInt(e.target.value, 10))}
              >
                <option value="2">Günde 2 Saat (Hafif Çalışma)</option>
                <option value="4">Günde 4 Saat (Orta Tempo)</option>
                <option value="6">Günde 6 Saat (Yoğun Tempo)</option>
                <option value="8">Günde 8 Saat (Tam Zamanlı Hazırlık)</option>
              </select>
            </div>

            {/* Target Area select */}
            <div>
              <label className="block text-[10px] font-bold text-indigo-800 uppercase mb-1">Odaklanmak İstediğiniz Sınav Alanı</label>
              <select
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={aiFocus}
                onChange={(e) => setAiFocus(e.target.value)}
              >
                <option value="Balanced">Tüm AGS Konuları (Dengeli)</option>
                <option value="AGS">Sözel ve Sayısal Yetenek Odaklı</option>
                <option value="Eğitim">Eğitim Bilimleri ve Mevzuat Odaklı</option>
              </select>
            </div>

            {/* Experience level */}
            <div>
              <label className="block text-[10px] font-bold text-indigo-800 uppercase mb-1">Mevcut Hazırlık Seviyeniz</label>
              <select
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={aiExp}
                onChange={(e) => setAiExp(e.target.value)}
              >
                <option value="Başlangıç">Başlangıç (Konu Eksikleri Çok)</option>
                <option value="Orta">Orta Düzey (Konuların Yarısı Bitti)</option>
                <option value="İleri">İleri Seviye (Sadece Soru ve Tekrar)</option>
              </select>
            </div>
          </div>

          {/* Days selector */}
          <div>
            <label className="block text-[10px] font-bold text-indigo-800 uppercase mb-1.5">Çalışmak İstediğiniz Günler</label>
            <div className="flex flex-wrap gap-2">
              {daysOfWeek.map((day) => {
                const isSelected = aiDays.includes(day);
                return (
                  <button
                    key={day}
                    onClick={() => handleToggleAiDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                        : "bg-white text-gray-500 hover:bg-gray-100 border-gray-200"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-indigo-100">
            <button
              onClick={() => setShowAiSettings(false)}
              className="px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              Vazgeç
            </button>
            <button
              onClick={handleTriggerAiGenerator}
              disabled={isGenerating}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all shadow-md"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Hazırlanıyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Yapay Zeka Programını Başlat
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Manual Add Block Panel and Filter Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Day Tabs */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedDayFilter("Hepsi")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedDayFilter === "Hepsi" ? "bg-slate-900 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            Bütün Günler ({weekBlocks.length})
          </button>
          {daysOfWeek.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDayFilter(day)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedDayFilter === day
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {day} ({weekBlocks.filter((b) => b.day === day).length})
            </button>
          ))}
        </div>

        {/* Add Block Manual Button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Ders Seansı Ekle
        </button>
      </div>

      {/* Manual Add Form Drawer */}
      {showAddForm && (
        <form onSubmit={handleAddManualBlock} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs space-y-3 animate-slideDown">
          <h3 className="text-xs font-extrabold text-gray-900 uppercase">YENİ DERS SEANSI EKLE</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-1">Gün</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newDay}
                onChange={(e) => setNewDay(e.target.value)}
              >
                {daysOfWeek.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-1">Ders Grubu</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
              >
                {subjectsList.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 mb-1">Konu Başlığı</label>
              <input
                type="text"
                placeholder="Örn: Rehberlik İlkeleri, Otizm Öğretim Uyarlamaları"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-1">Çalışma Süresi (Dakika)</label>
              <input
                type="number"
                min="10"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newDuration}
                onChange={(e) => setNewDuration(parseInt(e.target.value, 10) || 60)}
                required
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[10px] font-bold text-gray-500 mb-1">Açıklama / Hedef Tavsiyesi</label>
              <input
                type="text"
                placeholder="Örn: 2 adet video izle, 30 soru çöz"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newFocusDesc}
                onChange={(e) => setNewFocusDesc(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 text-gray-500 text-xs hover:bg-gray-100 rounded-lg"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
            >
              Seansı Ekle
            </button>
          </div>
        </form>
      )}

      {/* Program Blocks Grid */}
      <div className="space-y-6">
        {selectedDayFilter === "Hepsi" ? (
          // Grouped by Day view when displaying "All Days"
          daysOfWeek.map((day) => {
            const dayBlocks = groupedBlocks[day];
            if (dayBlocks.length === 0) return null;
            return (
              <div key={day} className="space-y-3">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-1.5">
                  <span className="text-sm font-black text-gray-800">{day}</span>
                  <span className="text-[10px] text-gray-400 font-bold bg-gray-100 px-2 py-0.5 rounded-full">
                    {dayBlocks.length} seans - {dayBlocks.reduce((acc, b) => acc + b.durationMinutes, 0)} dk
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dayBlocks.map((block) => (
                    <StudyBlockCard
                      key={block.id}
                      block={block}
                      onComplete={handleOpenCompleteModal}
                      onDelete={onDeleteBlock}
                    />
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          // Flat list view for selected Day filter
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedBlocks.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-100">
                <Info className="w-8 h-8 text-gray-300 mx-auto mb-2 animate-bounce" />
                <p className="text-gray-400 text-sm">Bu gün için ders seansı planlanmamış.</p>
              </div>
            ) : (
              displayedBlocks.map((block) => (
                <StudyBlockCard
                  key={block.id}
                  block={block}
                  onComplete={handleOpenCompleteModal}
                  onDelete={onDeleteBlock}
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* Study Completion Logging Overlay Modal */}
      {completingBlock && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl max-w-md w-full space-y-4 animate-scaleIn">
            <div className="flex items-center gap-2 text-indigo-800 bg-indigo-50/80 px-4 py-2 rounded-2xl w-fit border border-indigo-100">
              <CheckSquare className="w-5 h-5 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider">ÇALIŞMAYI TAMAMLA</span>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-base">{completingBlock.topic}</h3>
              <p className="text-xs text-gray-500 mt-0.5">Ders: {completingBlock.subject} • Süre: {completingBlock.durationMinutes} dk</p>
            </div>

            {/* Questions count input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-600">Bu çalışma seansında çözülen soru sayısı:</label>
              <input
                type="number"
                min="0"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20"
                value={solvedCount}
                onChange={(e) => setSolvedCount(parseInt(e.target.value, 10) || 0)}
              />
            </div>

            {/* Star Rating */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-600">Bu ders seansındaki verimlilik düzeyin:</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300 fill-transparent"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Study Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-600">Çalışma notları veya hatırlatmalar (Opsiyonel):</label>
              <textarea
                placeholder="Örn: Piaget'nin uyum sağlama kavramını biraz daha tekrar etmeliyim."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500/20 min-h-[70px]"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCompletingBlock(null)}
                className="flex-1 py-2 text-xs font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={handleSaveCompletion}
                className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition-colors shadow-xs"
              >
                Kaydet ve İlerle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Internal reusable Study Block Card Component
interface StudyBlockCardProps {
  key?: string;
  block: StudyBlock;
  onComplete: (block: StudyBlock) => void;
  onDelete: (blockId: string) => void;
}

function StudyBlockCard({ block, onComplete, onDelete }: StudyBlockCardProps) {
  const isOabt = block.subject.startsWith("ÖABT");
  
  return (
    <div
      className={`rounded-2xl p-4 border transition-all duration-200 flex flex-col justify-between ${
        block.completed
          ? "bg-indigo-50/20 border-indigo-100/70"
          : "bg-white border-gray-150 shadow-xs hover:border-gray-200 hover:shadow-md"
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex justify-between items-start gap-2">
          <span
            className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold ${
              isOabt
                ? "bg-purple-100 text-purple-700"
                : "bg-indigo-50 text-indigo-700 border border-indigo-100"
            }`}
          >
            {block.subject}
          </span>

          <div className="flex gap-1.5 shrink-0">
            {!block.completed && (
              <button
                onClick={() => onComplete(block)}
                className="p-1 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                title="Seansı tamamlandı olarak işaretle"
              >
                <CheckSquare className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => onDelete(block.id)}
              className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
              title="Seansı sil"
            >
              <Trash className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 text-xs md:text-sm">{block.topic}</h4>
          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-semibold mt-1">
            <span className="flex items-center gap-0.5">
              <Clock className="w-3 h-3 text-gray-400" />
              {block.durationMinutes} dk
            </span>
            <span>•</span>
            <span>{block.day}</span>
          </div>
        </div>

        <p className="text-[10px] text-gray-500 leading-relaxed bg-gray-50/70 p-2 rounded-lg border border-gray-100">
          {block.focusDescription}
        </p>
      </div>

      {/* Completed session details footer */}
      {block.completed && (
        <div className="mt-4 border-t border-indigo-100/60 pt-3 flex flex-col gap-1.5 text-[11px] text-indigo-800">
          <div className="flex justify-between items-center font-bold">
            <span className="flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5 text-indigo-600" />
              Seans Başarıyla Bitirildi
            </span>
            <span className="text-xs text-amber-500 flex items-center">
              {Array.from({ length: block.rating || 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
          </div>
          <p className="text-[10px] opacity-90 leading-tight">
            <strong>Çözülen Soru:</strong> {block.solvedQuestions || 0} adet
          </p>
          {block.notes && (
            <p className="text-[10px] bg-white p-1.5 rounded border border-indigo-100/50 italic opacity-80">
              "{block.notes}"
            </p>
          )}
        </div>
      )}
    </div>
  );
}
