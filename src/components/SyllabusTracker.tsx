import React, { useState } from "react";
import { Topic } from "../types";
import { Search, CheckCircle, Tv, BookOpen, Plus, Minus, ExternalLink, RefreshCw } from "lucide-react";

interface SyllabusTrackerProps {
  topics: Topic[];
  onUpdateTopic: (topicId: string, updates: Partial<Topic>) => void;
}

export default function SyllabusTracker({ topics, onUpdateTopic }: SyllabusTrackerProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>("Hepsi");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Get unique subject names
  const subjects = ["Hepsi", ...Array.from(new Set(topics.map((t) => t.subject)))];

  // Filter topics
  const filteredTopics = topics.filter((t) => {
    const matchesSubject = selectedSubject === "Hepsi" || t.subject === selectedSubject;
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  // Calculate stats for current subject
  const currentSubjectTopics = topics.filter((t) => selectedSubject === "Hepsi" || t.subject === selectedSubject);
  const totalTopicsCount = currentSubjectTopics.length;
  const watchedCount = currentSubjectTopics.filter((t) => t.watched).length;
  const studiedCount = currentSubjectTopics.filter((t) => t.studied).length;
  
  const totalQuestionsSolved = currentSubjectTopics.reduce((acc, t) => acc + t.questionsSolved, 0);
  const totalQuestionsTarget = currentSubjectTopics.reduce((acc, t) => acc + t.questionsTarget, 0);

  const watchedPercentage = totalTopicsCount > 0 ? Math.round((watchedCount / totalTopicsCount) * 100) : 0;
  const studiedPercentage = totalTopicsCount > 0 ? Math.round((studiedCount / totalTopicsCount) * 100) : 0;
  const questionPercentage = totalQuestionsTarget > 0 ? Math.round((totalQuestionsSolved / totalQuestionsTarget) * 100) : 0;

  const handleIncrement = (topicId: string, current: number, target: number, step: number) => {
    const newValue = Math.min(target, current + step);
    onUpdateTopic(topicId, { questionsSolved: newValue });
  };

  const handleDecrement = (topicId: string, current: number, step: number) => {
    const newValue = Math.max(0, current - step);
    onUpdateTopic(topicId, { questionsSolved: newValue });
  };

  const handleSetTarget = (topicId: string, value: string) => {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      onUpdateTopic(topicId, { questionsTarget: parsed });
    }
  };

  const handleSetSolved = (topicId: string, value: string) => {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      onUpdateTopic(topicId, { questionsSolved: parsed });
    }
  };

  return (
    <div className="space-y-6" id="syllabus-tracker-section">
      {/* Subject Filter Panel */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Konu Dağılımı ve Takip Sistemi
        </h2>
        
        {/* Search and Filter Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Konu veya ders ara..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {subjects.map((subj) => (
              <button
                key={subj}
                onClick={() => setSelectedSubject(subj)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                  selectedSubject === subj
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Visualizers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl">
          {/* Videos progress */}
          <div className="bg-white p-4 rounded-lg border border-gray-100">
            <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
              <span>Video İzleme Durumu</span>
              <span className="text-indigo-600 font-bold">{watchedCount}/{totalTopicsCount} ({watchedPercentage}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${watchedPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Study progress */}
          <div className="bg-white p-4 rounded-lg border border-gray-100">
            <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
              <span>Konu Çalışma İlerlemesi</span>
              <span className="text-indigo-500 font-bold">{studiedCount}/{totalTopicsCount} ({studiedPercentage}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${studiedPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Question Solving progress */}
          <div className="bg-white p-4 rounded-lg border border-gray-100">
            <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
              <span>Çözülen Soru İlerlemesi</span>
              <span className="text-indigo-700 font-bold">{totalQuestionsSolved}/{totalQuestionsTarget} Soru ({questionPercentage}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-indigo-400 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, questionPercentage)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTopics.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 text-sm">Aradığınız kriterlere uygun konu bulunamadı.</p>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isOabt = topic.subject.startsWith("ÖABT");
            const searchQuery = `${isOabt ? "Özel Eğitim ÖABT" : "AGS"} ${topic.name} konu anlatımı`;
            const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;

            return (
              <div 
                key={topic.id} 
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-xs hover:shadow-md hover:border-gray-200 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Left block: Title, category, weight info */}
                <div className="space-y-2 max-w-md">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                      isOabt 
                        ? "bg-purple-50 text-purple-700 border border-purple-100" 
                        : "bg-indigo-50 text-indigo-700 border border-indigo-100"
                    }`}>
                      {topic.subject}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium bg-gray-100 px-2 py-0.5 rounded-md">
                      Sınav Ağırlığı: %{topic.weight}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                    {topic.name}
                  </h3>
                </div>

                {/* Center block: Toggle status (Video, Study) */}
                <div className="flex items-center gap-4">
                  {/* Video Watched toggle */}
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={topic.watched}
                      onChange={(e) => onUpdateTopic(topic.id, { watched: e.target.checked })}
                      className="hidden"
                    />
                    <div className={`p-2 rounded-lg transition-colors duration-200 ${
                      topic.watched 
                        ? "bg-indigo-50 text-indigo-600 border border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border border-gray-200 hover:bg-gray-100"
                    } border`}>
                      <Tv className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-medium select-none ${topic.watched ? "text-indigo-700" : "text-gray-500"}`}>
                      Video
                    </span>
                  </label>

                  {/* Concept Studied toggle */}
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={topic.studied}
                      onChange={(e) => onUpdateTopic(topic.id, { studied: e.target.checked })}
                      className="hidden"
                    />
                    <div className={`p-2 rounded-lg transition-colors duration-200 ${
                      topic.studied 
                        ? "bg-indigo-50/50 text-indigo-600 border border-indigo-200/80" 
                        : "bg-gray-50 text-gray-400 border border-gray-200 hover:bg-gray-100"
                    } border`}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-medium select-none ${topic.studied ? "text-indigo-700" : "text-gray-500"}`}>
                      Özet/Çalışma
                    </span>
                  </label>
                </div>

                {/* Right block: Question Counter & External Youtube Search */}
                <div className="flex items-center justify-between md:justify-end gap-4 border-t pt-4 md:border-t-0 md:pt-0">
                  {/* Soru çözme kontrolü */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">Soru:</span>
                    <div className="flex items-center border border-gray-200 bg-gray-50 rounded-lg p-1">
                      <button 
                        onClick={() => handleDecrement(topic.id, topic.questionsSolved, 10)}
                        className="p-1 hover:bg-gray-200 text-gray-500 rounded transition-colors"
                        title="10 azalt"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <input
                        type="number"
                        className="w-12 text-center text-xs font-bold bg-transparent border-0 focus:ring-0 p-0"
                        value={topic.questionsSolved}
                        onChange={(e) => handleSetSolved(topic.id, e.target.value)}
                      />
                      <span className="text-gray-300 text-xs px-1">/</span>
                      <input
                        type="number"
                        className="w-12 text-center text-xs font-semibold bg-transparent text-gray-400 border-0 focus:ring-0 p-0"
                        value={topic.questionsTarget}
                        onChange={(e) => handleSetTarget(topic.id, e.target.value)}
                        placeholder="Hedef"
                        title="Hedef soru sayısı"
                      />
                      <button 
                        onClick={() => handleIncrement(topic.id, topic.questionsSolved, topic.questionsTarget, 10)}
                        className="p-1 hover:bg-gray-200 text-gray-500 rounded transition-colors"
                        title="10 arttır"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* YouTube Link */}
                  <a 
                    href={youtubeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-lg text-xs font-semibold transition-colors border border-red-100"
                    title="YouTube'da konu anlatım videoları ara"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>YouTube'da İzle</span>
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
