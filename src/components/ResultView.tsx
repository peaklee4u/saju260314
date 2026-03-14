import { useEffect, useRef } from 'react';
import { CATEGORY_META } from '../constants/timeSlots';
import type { SajuFormData, SajuResult } from '../types/saju.types';
import ResultCard from './ResultCard';

interface ResultViewProps {
  formData: SajuFormData;
  result: SajuResult;
  onRestart: () => void;
}

export default function ResultView({ formData, result, onRestart }: ResultViewProps) {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleCopy = async () => {
    const lines: string[] = [
      `=== 사주 분석 결과 ===`,
      `이름: ${formData.name || '익명'} | 성별: ${formData.gender}`,
      `생년월일: ${formData.year}년 ${formData.month}월 ${formData.day}일 (${formData.calendarType})`,
      `태어난 시간: ${formData.birthHour}`,
      ``,
    ];

    for (const meta of CATEGORY_META) {
      const data = result[meta.key];
      if (data) {
        lines.push(`【${meta.icon} ${meta.label}】 ★ ${data.score}/5`);
        lines.push(data.analysis);
        lines.push('');
      }
    }

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      alert('결과가 클립보드에 복사되었습니다!');
    } catch {
      alert('복사에 실패했습니다. 직접 선택하여 복사해주세요.');
    }
  };

  return (
    <div className="min-h-screen px-4 py-10" ref={topRef}>
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-yellow-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">☯</div>
          <h1 className="text-3xl font-bold mb-2"
              style={{ background: 'linear-gradient(135deg, #f0c040, #9b59b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            사주 분석 결과
          </h1>
          {/* User info summary */}
          <div className="inline-flex items-center gap-3 mt-2 px-5 py-2 rounded-full glass-card text-sm text-white/60">
            <span>{formData.name || '익명'}</span>
            <span>·</span>
            <span>{formData.gender}성</span>
            <span>·</span>
            <span>{formData.year}년 {formData.month}월 {formData.day}일</span>
            <span>·</span>
            <span>{formData.calendarType}</span>
            {formData.birthHour !== '모름' && (
              <>
                <span>·</span>
                <span>{formData.birthHour}</span>
              </>
            )}
          </div>
        </div>

        {/* Result cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {CATEGORY_META.map((meta, i) => {
            const data = result[meta.key];
            if (!data) return null;
            return (
              <ResultCard
                key={meta.key}
                icon={meta.icon}
                label={meta.label}
                color={meta.color}
                borderColor={meta.borderColor}
                glowColor={meta.glowColor}
                data={data}
                index={i}
              />
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-8">
          <button
            onClick={onRestart}
            className="btn-primary px-8 py-3 text-sm flex items-center gap-2"
          >
            <span>↩</span> 다시 분석하기
          </button>
          <button
            onClick={handleCopy}
            className="btn-gold px-8 py-3 text-sm flex items-center gap-2"
          >
            <span>📋</span> 결과 복사하기
          </button>
        </div>

        {/* Footer disclaimer */}
        <p className="text-center text-white/20 text-xs pb-4">
          본 분석 결과는 전통 명리학을 바탕으로 한 참고 정보이며, 인생의 중요한 결정에는 전문가와 상담하세요.
        </p>
      </div>
    </div>
  );
}
