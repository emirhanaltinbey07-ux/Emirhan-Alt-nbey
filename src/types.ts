export interface Topic {
  id: string;
  name: string;
  subject: string; // e.g. "Sözel Yetenek", "Sayısal Yetenek", "Tarih", "Coğrafya", "Eğitim Bilimleri", "Mevzuat", "ÖABT Özel Eğitim (Alan Bilgisi)", "ÖABT Özel Eğitim (Alan Eğitimi)"
  weight: number; // Approximate exam weight percentage
  watched: boolean;
  studied: boolean;
  questionsSolved: number;
  questionsTarget: number;
}

export interface StudyBlock {
  id: string;
  week: number; // 1 to 8
  day: string; // "Pazartesi", "Salı", ...
  subject: string;
  topic: string;
  durationMinutes: number;
  completed: boolean;
  solvedQuestions?: number;
  rating?: number; // 1-5 stars
  notes?: string;
  focusDescription?: string;
}

export interface TestBook {
  id: string;
  name: string;
  publisher: string;
  linkedSubject: string;
  totalTests: number;
  completedTests: number;
}

export interface StudyLog {
  id: string;
  date: string; // YYYY-MM-DD
  subject: string;
  durationMinutes: number;
  questionsSolved: number;
  rating?: number;
}
