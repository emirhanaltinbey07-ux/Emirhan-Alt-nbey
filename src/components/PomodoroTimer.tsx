import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer, Volume2, VolumeX, CheckCircle, Award, X } from "lucide-react";
import { StudyBlock } from "../types";

interface PomodoroTimerProps {
  activeBlocks: StudyBlock[];
  onLogMinutes: (blockId: string, minutes: number) => void;
}

export default function PomodoroTimer({ activeBlocks, onLogMinutes }: PomodoroTimerProps) {
  const [mode, setMode] = useState<"work" | "shortBreak" | "longBreak">("work");
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60); // 25 minutes default
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [selectedBlockId, setSelectedBlockId] = useState<string>("");
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [notification, setNotification] = useState<{ title: string; body: string } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound generator using Web Audio API
  const playSound = (type: "workDone" | "breakDone" | "tick") => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === "workDone") {
        // High, joyful melody
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.15);
          gain.gain.setValueAtTime(0.2, ctx.currentTime + index * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + index * 0.15 + 0.3);
          osc.start(ctx.currentTime + index * 0.15);
          osc.stop(ctx.currentTime + index * 0.15 + 0.4);
        });
      } else if (type === "breakDone") {
        // Calming ambient tone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      } else if (type === "tick") {
        // Soft click
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch (e) {
      console.warn("Audio Context blocked or failed:", e);
    }
  };

  const modeTimes = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  };

  useEffect(() => {
    // Sync time when mode changes
    setTimeLeft(modeTimes[mode]);
    setIsRunning(false);
  }, [mode]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsRunning(false);
            handleSessionComplete();
            return 0;
          }
          // Optional tick sound every minute or just simple countdown
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode]);

  const handleSessionComplete = () => {
    if (mode === "work") {
      setCompletedSessions((prev) => prev + 1);
      playSound("workDone");
      // Log minutes to selected study block if possible
      if (selectedBlockId) {
        onLogMinutes(selectedBlockId, 25);
      }
      setNotification({
        title: "Tebrikler!",
        body: "25 dakikalık çalışma seansını tamamladın. Şimdi kısa bir mola zamanı!"
      });
      setMode("shortBreak");
    } else {
      playSound("breakDone");
      setNotification({
        title: "Mola Bitti!",
        body: "Mola süresi doldu! Yeni seans için odaklanmaya hazır mısın?"
      });
      setMode("work");
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    playSound("tick");
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(modeTimes[mode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Calculate circular progress dash offset
  const maxSeconds = modeTimes[mode];
  const progressPercent = ((maxSeconds - timeLeft) / maxSeconds) * 100;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col items-center relative" id="pomodoro-timer-section">
      <div className="w-full flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <Timer className="w-5 h-5 text-indigo-600 animate-pulse" />
          Pomodoro Odaklanma Saati
        </h3>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2 rounded-lg transition-colors ${
            soundEnabled ? "bg-indigo-50 text-indigo-600" : "bg-gray-100 text-gray-400"
          }`}
          title={soundEnabled ? "Sesi Kapat" : "Sesi Aç"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* State Notification Toast */}
      {notification && (
        <div className="w-full bg-indigo-50 border border-indigo-100 rounded-xl p-3.5 mb-5 flex items-start gap-2.5 animate-slideDown relative">
          <div className="flex-1">
            <h4 className="text-xs font-bold text-indigo-950">{notification.title}</h4>
            <p className="text-[11px] text-indigo-700/90 mt-0.5 leading-relaxed">{notification.body}</p>
          </div>
          <button 
            onClick={() => setNotification(null)}
            className="p-1 text-indigo-400 hover:text-indigo-700 rounded-lg transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Mode Selectors */}
      <div className="flex gap-2 mb-6 bg-gray-50 p-1.5 rounded-xl border border-gray-100 w-full overflow-x-auto justify-center">
        <button
          onClick={() => setMode("work")}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            mode === "work" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-800"
          }`}
        >
          Ders Çalışma (25dk)
        </button>
        <button
          onClick={() => setMode("shortBreak")}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            mode === "shortBreak" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-800"
          }`}
        >
          Kısa Mola (5dk)
        </button>
        <button
          onClick={() => setMode("longBreak")}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            mode === "longBreak" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-800"
          }`}
        >
          Uzun Mola (15dk)
        </button>
      </div>

      {/* Circular Timer Visualizer */}
      <div className="relative w-52 h-52 flex items-center justify-center mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="104"
            cy="104"
            r={radius}
            className="stroke-gray-100 fill-none"
            strokeWidth="8"
          />
          <circle
            cx="104"
            cy="104"
            r={radius}
            className="stroke-indigo-600 fill-none transition-all duration-300"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-gray-900 tracking-tight font-mono">
            {formatTime(timeLeft)}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1">
            {mode === "work" ? "DERS ÇALIŞILIYOR" : "MOLA SÜRESİ"}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={toggleTimer}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md hover:scale-105 transition-all ${
            isRunning ? "bg-amber-500 animate-pulse" : "bg-indigo-600"
          }`}
        >
          {isRunning ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-1" />}
        </button>
        <button
          onClick={resetTimer}
          className="w-14 h-14 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-200 hover:scale-105 transition-all border border-gray-200"
          title="Sıfırla"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Link Session with Study Plan */}
      {mode === "work" && (
        <div className="w-full border-t border-gray-100 pt-5 space-y-3">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
            Süreyi Çalışma Programına Bağla
          </label>
          <select
            value={selectedBlockId}
            onChange={(e) => setSelectedBlockId(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">-- Tamamlandığında hangi konuya eklensin? --</option>
            {activeBlocks
              .filter((b) => !b.completed)
              .map((block) => (
                <option key={block.id} value={block.id}>
                  {block.day} - {block.subject}: {block.topic} ({block.durationMinutes}dk)
                </option>
              ))}
          </select>
          <p className="text-[10px] text-gray-400">
            * Pomodoro tamamlandığında seçili çalışma bloğuna <strong>+25 dakika</strong> eklenir ve ilerlemenize yansır.
          </p>
        </div>
      )}

      {/* Sessions Count */}
      <div className="mt-4 flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
        <Award className="w-4 h-4 text-indigo-600" />
        <span className="text-xs font-bold text-indigo-800">Bugün: {completedSessions} Seans Odaklanıldı</span>
      </div>
    </div>
  );
}
