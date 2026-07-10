import React, { useState } from "react";
import { TestBook } from "../types";
import { Book, Plus, Minus, Trash, CheckSquare, Sparkles } from "lucide-react";

interface TestBookTrackerProps {
  books: TestBook[];
  onAddBook: (book: Omit<TestBook, "id">) => void;
  onUpdateBook: (bookId: string, updates: Partial<TestBook>) => void;
  onDeleteBook: (bookId: string) => void;
  subjects: string[];
}

export default function TestBookTracker({ books, onAddBook, onUpdateBook, onDeleteBook, subjects }: TestBookTrackerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBookName, setNewBookName] = useState("");
  const [newPublisher, setNewPublisher] = useState("");
  const [newSubject, setNewSubject] = useState(subjects[0] || "Eğitim Bilimleri");
  const [newTotalTests, setNewTotalTests] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookName.trim()) return;

    onAddBook({
      name: newBookName,
      publisher: newPublisher || "Belirtilmedi",
      linkedSubject: newSubject,
      totalTests: newTotalTests,
      completedTests: 0,
    });

    setNewBookName("");
    setNewPublisher("");
    setNewTotalTests(30);
    setShowAddForm(false);
  };

  const handleIncrement = (bookId: string, current: number, total: number) => {
    if (current < total) {
      onUpdateBook(bookId, { completedTests: current + 1 });
    }
  };

  const handleDecrement = (bookId: string, current: number) => {
    if (current > 0) {
      onUpdateBook(bookId, { completedTests: current - 1 });
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs" id="testbook-tracker-section">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Book className="w-5 h-5 text-indigo-600" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Soru Bankaları & Test Kitaplarım</h2>
            <p className="text-xs text-gray-500">Mevcut test kitaplarının ilerlemesini takip et</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Kitap Ekle</span>
        </button>
      </div>

      {/* Add Book Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-150 mb-6 space-y-3 animate-slideDown">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Kitap / Soru Bankası Adı</label>
              <input
                type="text"
                placeholder="Örn: ÖABT Özel Eğitim Çözümlü Soru Bankası"
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newBookName}
                onChange={(e) => setNewBookName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Yayın / Yayınevi</label>
              <input
                type="text"
                placeholder="Örn: Pegem Akademi, Yargı, Hoca Kafası"
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newPublisher}
                onChange={(e) => setNewPublisher(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">İlgili Ders / Alan</label>
              <select
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
              >
                {subjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Toplam Test Sayısı</label>
              <input
                type="number"
                min="1"
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500/20"
                value={newTotalTests}
                onChange={(e) => setNewTotalTests(parseInt(e.target.value, 10) || 1)}
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 text-gray-500 text-xs hover:bg-gray-100 rounded-lg font-medium"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors"
            >
              Kitabı Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Books List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {books.length === 0 ? (
          <div className="col-span-2 text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-100 rounded-2xl">
            Henüz kitap eklenmemiş. "Kitap Ekle" butonuyla soru bankalarınızı kaydedebilirsiniz.
          </div>
        ) : (
          books.map((book) => {
            const progressPercent = Math.round((book.completedTests / book.totalTests) * 100);
            return (
              <div
                key={book.id}
                className="bg-gray-50/50 rounded-xl p-4 border border-gray-100 hover:border-gray-200 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                      {book.linkedSubject}
                    </span>
                    <button
                      onClick={() => onDeleteBook(book.id)}
                      className="p-1 hover:bg-red-50 hover:text-red-500 text-gray-400 rounded-md transition-colors"
                      title="Kitabı sil"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm leading-snug">
                    {book.name}
                  </h3>
                  <p className="text-[10px] text-gray-400 font-medium">Yayıncı: {book.publisher}</p>
                </div>

                {/* Progress Indicators */}
                <div className="mt-4 space-y-2 border-t border-gray-100/60 pt-3">
                  <div className="flex justify-between text-xs font-bold text-gray-500">
                    <span>Tamamlanan Test:</span>
                    <span className="text-indigo-600">
                      {book.completedTests} / {book.totalTests} ({progressPercent}%)
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>

                  {/* Book progress controllers */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <CheckSquare className="w-3 h-3 text-indigo-500" />
                      {book.totalTests - book.completedTests} test kaldı
                    </span>

                    <div className="flex gap-1 border border-gray-200 rounded-lg p-0.5 bg-white">
                      <button
                        onClick={() => handleDecrement(book.id, book.completedTests)}
                        className="p-1 hover:bg-gray-100 rounded text-gray-500"
                        title="1 test azalt"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-2">{book.completedTests}</span>
                      <button
                        onClick={() => handleIncrement(book.id, book.completedTests, book.totalTests)}
                        className="p-1 hover:bg-gray-100 rounded text-gray-500"
                        title="1 test arttır"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
