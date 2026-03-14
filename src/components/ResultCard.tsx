import { useEffect, useState } from 'react';
import type { CategoryResult } from '../types/saju.types';

interface ResultCardProps {
  icon: string;
  label: string;
  color: string;
  borderColor: string;
  glowColor: string;
  data: CategoryResult;
  index: number;
}

function StarRating({ score }: { score: number }) {
  const normalized = Math.min(5, Math.max(1, Math.round(score)));
  return (
    <div className="flex items-center gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-xl ${i < normalized ? 'text-yellow-400' : 'text-white/15'}`}
        >
          ★
        </span>
      ))}
      <span className="text-white/40 text-xs ml-1">{normalized}.0 / 5.0</span>
    </div>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) {
      setDone(true);
      return;
    }
    // Type faster for longer texts
    const speed = text.length > 500 ? 8 : 15;
    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 3));
    }, speed);
    return () => clearTimeout(timer);
  }, [started, displayed, text]);

  return (
    <p className={`text-white/75 text-sm leading-relaxed whitespace-pre-line ${!done && started ? 'typing-cursor' : ''}`}>
      {displayed || (started ? '' : '')}
    </p>
  );
}

export default function ResultCard({
  icon,
  label,
  color,
  borderColor,
  glowColor,
  data,
  index,
}: ResultCardProps) {
  const [expanded, setExpanded] = useState(false);
  const preview = data.analysis.slice(0, 180);
  const hasMore = data.analysis.length > 180;

  return (
    <div
      className={`card-appear glass-card border ${borderColor} bg-gradient-to-br ${color} p-6 shadow-lg ${glowColor}`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl leading-none mt-0.5">{icon}</span>
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg leading-tight">{label}</h3>
          <StarRating score={data.score} />
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10 mb-4" />

      {/* Analysis text */}
      <div className="relative">
        {expanded ? (
          <TypewriterText text={data.analysis} delay={index * 120} />
        ) : (
          <p className="text-white/75 text-sm leading-relaxed">
            {preview}{hasMore ? '...' : ''}
          </p>
        )}
      </div>

      {/* Expand/Collapse */}
      {hasMore && (
        <button
          onClick={() => setExpanded(v => !v)}
          className="mt-3 text-yellow-400/70 hover:text-yellow-400 text-xs flex items-center gap-1 transition-colors"
        >
          {expanded ? (
            <><span>▲</span> 접기</>
          ) : (
            <><span>▼</span> 전체 분석 보기</>
          )}
        </button>
      )}
    </div>
  );
}
