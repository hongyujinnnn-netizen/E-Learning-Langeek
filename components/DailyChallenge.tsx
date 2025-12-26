import { useState } from 'react';
import { CheckCircle, XCircle, Zap, Puzzle, Sparkles } from 'lucide-react';

// Define the shape of the data this component expects
interface DailyChallengeProps {
  category: "Phrasal Verbs" | "Collocations" | "Proverbs";
  question: React.ReactNode; // Allows HTML like <span> inside
  options: string[];
  correctIndex: number;
  successMessage: string;
}

export default function DailyChallenge({ 
  category, 
  question, 
  options, 
  correctIndex, 
  successMessage 
}: DailyChallengeProps) {
  const [answered, setAnswered] = useState<number | null>(null);

  // Configuration for different themes
  const themes = {
    "Phrasal Verbs": { 
      bg: "bg-purple-50", 
      accent: "text-purple-600", 
      icon: Zap, 
      gradient: "from-purple-500 to-indigo-600" 
    },
    "Collocations": { 
      bg: "bg-blue-50", 
      accent: "text-blue-600", 
      icon: Puzzle, 
      gradient: "from-blue-500 to-cyan-600" 
    },
    "Proverbs": { 
      bg: "bg-amber-50", 
      accent: "text-amber-600", 
      icon: Sparkles, 
      gradient: "from-amber-500 to-orange-600" 
    },
  };

  // Fallback to "Phrasal Verbs" style if category doesn't match
  const theme = themes[category] || themes["Phrasal Verbs"];
  const Icon = theme.icon;

  return (
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
      {/* Dynamic Background Blob */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${theme.bg} rounded-bl-full -z-0`}></div>

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 relative z-10">
        <div className={`bg-gradient-to-br ${theme.gradient} text-white p-2 rounded-lg shadow-md`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-bold text-lg text-slate-800">Daily Challenge</h3>
      </div>

      {/* Question */}
      <div className="space-y-4 relative z-10">
        <div className="text-slate-600 font-medium">{question}</div>

        {/* Options */}
        <div className="space-y-2">
          {options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => setAnswered(idx)}
              disabled={answered !== null}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border flex items-center justify-between
                ${answered === null
                  ? `bg-slate-50 border-slate-100 text-slate-600 hover:${theme.bg} hover:border-slate-200 hover:${theme.accent}`
                  : answered === idx && idx === correctIndex
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : answered === idx && idx !== correctIndex
                      ? "bg-red-50 border-red-200 text-red-600"
                      : idx === correctIndex
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "opacity-50"
                }
              `}
            >
              {opt}
              {answered === idx && idx === correctIndex && <CheckCircle className="w-4 h-4" />}
              {answered === idx && idx !== correctIndex && <XCircle className="w-4 h-4" />}
            </button>
          ))}
        </div>

        {/* Success Message */}
        {answered === correctIndex && (
          <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg animate-in fade-in slide-in-from-top-2">
            🎉 {successMessage}
          </div>
        )}
      </div>
    </div>
  );
}