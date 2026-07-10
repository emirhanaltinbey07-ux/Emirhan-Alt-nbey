import React from "react";
import { Topic, StudyBlock, TestBook, StudyLog } from "../types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Award, Zap, BookOpen, CheckCircle, Flame, BarChart2 } from "lucide-react";

interface AnalyticsDashboardProps {
  topics: Topic[];
  blocks: StudyBlock[];
  books: TestBook[];
}

export default function AnalyticsDashboard({ topics, blocks, books }: AnalyticsDashboardProps) {
  // 1. Calculate General Aggregates
  const totalSolvedQuestions = topics.reduce((acc, t) => acc + t.questionsSolved, 0);
  const totalTargetQuestions = topics.reduce((acc, t) => acc + t.questionsTarget, 0);
  const completedBlocks = blocks.filter((b) => b.completed).length;
  const totalBlocks = blocks.length;

  const watchedTopics = topics.filter((t) => t.watched).length;
  const studiedTopics = topics.filter((t) => t.studied).length;
  const totalTopics = topics.length;

  // 2. Aggregate Data for Recharts
  // Chart A: Subject Progress (Studied vs Total topics in each main subject)
  const subjectsMap: { [key: string]: { total: number; studied: number; solved: number } } = {};
  
  topics.forEach((t) => {
    const parentSubj = t.subject;
    if (!subjectsMap[parentSubj]) {
      subjectsMap[parentSubj] = { total: 0, studied: 0, solved: 0 };
    }
    subjectsMap[parentSubj].total += 1;
    if (t.studied) subjectsMap[parentSubj].studied += 1;
    subjectsMap[parentSubj].solved += t.questionsSolved;
  });

  const subjectProgressData = Object.keys(subjectsMap).map((subj) => ({
    name: subj,
    "Toplam Konu": subjectsMap[subj].total,
    "Tamamlanan": subjectsMap[subj].studied,
    "Çözülen Soru": subjectsMap[subj].solved,
  }));

  // Chart B: Solved Questions Share by Subject (Pie Chart)
  const COLORS = ["#059669", "#2563EB", "#7C3AED", "#EA580C", "#DB2777", "#F59E0B", "#4B5563"];
  const pieData = Object.keys(subjectsMap)
    .filter((subj) => subjectsMap[subj].solved > 0)
    .map((subj, idx) => ({
      name: subj,
      value: subjectsMap[subj].solved,
    }));

  // 3. Official Exam Weighting Data for Display
  const officialWeights = [
    { name: "Eğitim Bilimleri", weight: "37.5%", desc: "Eğitim Bilimleri ve Türk Millî Eğitim Sistemi" },
    { name: "Sözel Yetenek", weight: "18.75%", desc: "Sözcük, Cümle, Paragraf ve Sözel Mantık" },
    { name: "Sayısal Yetenek", weight: "18.75%", desc: "Matematik, Grafik Yorumlama ve Mantık" },
    { name: "Mevzuat", weight: "10%", desc: "Anayasa, Kanunlar ve Öğretmenlik Kanunu" },
    { name: "Tarih", weight: "7.5%", desc: "Osmanlı, Cumhuriyet ve Çağdaş Dünya" },
    { name: "Coğrafya", weight: "7.5%", desc: "Fiziki ve Beşerî/Ekonomik" },
  ];

  return (
    <div className="space-y-6" id="analytics-dashboard-section">
      {/* High Level Key-Value Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Solved Questions */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">Çözülen Soru</span>
            <span className="text-xl font-black text-gray-900 block">{totalSolvedQuestions} adet</span>
            <span className="text-[10px] text-gray-400">Hedef: {totalTargetQuestions}</span>
          </div>
        </div>

        {/* Completed Blocks */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">Haftalık İlerleme</span>
            <span className="text-xl font-black text-gray-900 block">
              {completedBlocks} / {totalBlocks} Blok
            </span>
            <span className="text-[10px] text-gray-400">
              Tamamlanma: {totalBlocks > 0 ? Math.round((completedBlocks / totalBlocks) * 100) : 0}%
            </span>
          </div>
        </div>

        {/* Topics Studied */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">Çalışılan Konu</span>
            <span className="text-xl font-black text-gray-900 block">
              {studiedTopics} / {totalTopics}
            </span>
            <span className="text-[10px] text-gray-400">İzlenen Video: {watchedTopics}</span>
          </div>
        </div>

        {/* Solved Test booklets */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-bold block uppercase tracking-wider">Soru Bankaları</span>
            <span className="text-xl font-black text-gray-900 block">
              {books.reduce((acc, b) => acc + b.completedTests, 0)} Test
            </span>
            <span className="text-[10px] text-gray-400">Kayıtlı Soru Bankası: {books.length}</span>
          </div>
        </div>
      </div>

      {/* Recharts Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject-Wise Completion Progress Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-1.5 uppercase tracking-wider">
            <BarChart2 className="w-4 h-4 text-emerald-600" />
            Derslere Göre Konu Bitirme Durumu
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectProgressData}
                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Toplam Konu" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Tamamlanan" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Questions Solved distribution Pie Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-1.5 uppercase tracking-wider">
            <Award className="w-4 h-4 text-emerald-600" />
            Çözülen Soru Paylaşımı (%)
          </h3>
          <div className="h-64 flex flex-col md:flex-row items-center justify-between">
            {pieData.length === 0 ? (
              <div className="w-full text-center text-xs text-gray-400 py-12">
                Grafik oluşturulabilmesi için test çözüp soru sayılarını kaydedin.
              </div>
            ) : (
              <>
                <div className="w-full md:w-1/2 h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value} soru`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Legend list */}
                <div className="w-full md:w-1/2 space-y-1.5 pt-4 md:pt-0 pl-4">
                  {pieData.map((item, idx) => (
                    <div key={item.name} className="flex items-center gap-2 text-xs">
                      <div
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                      ></div>
                      <span className="text-gray-600 font-medium truncate max-w-[120px]">{item.name}:</span>
                      <span className="font-extrabold text-gray-900 ml-auto">{item.value} Soru</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Official Academy Exam Weightings Grid Display */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
        <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-1.5 uppercase tracking-wider">
          <Award className="w-4 h-4 text-emerald-600" />
          Resmi Akademi Giriş Sınavı (AGS) Konu Dağılımı ve Soru Ağırlıkları
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {officialWeights.map((w, idx) => (
            <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-gray-900 text-xs">{w.name}</h4>
                <p className="text-[10px] text-gray-400 mt-1">{w.desc}</p>
              </div>
              <div className="text-right mt-3">
                <span className="text-lg font-black text-emerald-600">{w.weight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
