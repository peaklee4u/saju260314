import { useState } from 'react';
import { TIME_SLOTS } from '../constants/timeSlots';
import type { SajuFormData, CalendarType, Gender } from '../types/saju.types';

interface SajuFormProps {
  onSubmit: (data: SajuFormData) => void;
}

const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1899 }, (_, i) => 1900 + i).reverse();
const months = Array.from({ length: 12 }, (_, i) => i + 1);

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export default function SajuForm({ onSubmit }: SajuFormProps) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('남');
  const [year, setYear] = useState<number>(1990);
  const [month, setMonth] = useState<number>(1);
  const [day, setDay] = useState<number>(1);
  const [birthHour, setBirthHour] = useState<string>('모름');
  const [calendarType, setCalendarType] = useState<CalendarType>('양력');
  const [birthplace, setBirthplace] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const daysInMonth = getDaysInMonth(year, month);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (year < 1900 || year > currentYear) {
      newErrors.year = '올바른 년도를 선택해주세요.';
    }
    if (day > daysInMonth) {
      newErrors.day = '해당 월에 존재하지 않는 날짜입니다.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ name, gender, year, month, day, birthHour, calendarType, birthplace });
  };

  return (
    <div className="min-h-screen px-4 py-10">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-900/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">☯</div>
          <h1 className="text-3xl font-bold"
              style={{ background: 'linear-gradient(135deg, #f0c040, #9b59b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            사주 정보 입력
          </h1>
          <p className="text-white/40 text-sm mt-1">정확한 정보를 입력할수록 분석 결과가 정밀합니다</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 이름 */}
          <div className="glass-card p-5">
            <label className="block text-white/70 text-sm mb-2 font-medium">
              이름 <span className="text-white/30 text-xs">(선택)</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="홍길동"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={20}
            />
          </div>

          {/* 성별 */}
          <div className="glass-card p-5">
            <label className="block text-white/70 text-sm mb-3 font-medium">성별</label>
            <div className="flex gap-4">
              {(['남', '여'] as Gender[]).map(g => (
                <label key={g} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={gender === g}
                    onChange={() => setGender(g)}
                    className="w-4 h-4"
                  />
                  <span className={`text-sm font-medium transition-colors ${gender === g ? 'text-yellow-400' : 'text-white/60 group-hover:text-white/80'}`}>
                    {g === '남' ? '👨 남성' : '👩 여성'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* 생년월일 */}
          <div className="glass-card p-5">
            <label className="block text-white/70 text-sm mb-2 font-medium">생년월일</label>

            {/* 양력/음력 */}
            <div className="flex gap-4 mb-4">
              {(['양력', '음력'] as CalendarType[]).map(t => (
                <label key={t} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="calendarType"
                    value={t}
                    checked={calendarType === t}
                    onChange={() => setCalendarType(t)}
                    className="w-4 h-4"
                  />
                  <span className={`text-sm font-medium transition-colors ${calendarType === t ? 'text-yellow-400' : 'text-white/60 group-hover:text-white/80'}`}>
                    {t}
                  </span>
                </label>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {/* 년 */}
              <div>
                <label className="block text-white/40 text-xs mb-1">년</label>
                <select
                  className="select-field text-sm"
                  value={year}
                  onChange={e => setYear(Number(e.target.value))}
                >
                  {years.map(y => (
                    <option key={y} value={y}>{y}년</option>
                  ))}
                </select>
                {errors.year && <p className="text-red-400 text-xs mt-1">{errors.year}</p>}
              </div>
              {/* 월 */}
              <div>
                <label className="block text-white/40 text-xs mb-1">월</label>
                <select
                  className="select-field text-sm"
                  value={month}
                  onChange={e => setMonth(Number(e.target.value))}
                >
                  {months.map(m => (
                    <option key={m} value={m}>{m}월</option>
                  ))}
                </select>
              </div>
              {/* 일 */}
              <div>
                <label className="block text-white/40 text-xs mb-1">일</label>
                <select
                  className="select-field text-sm"
                  value={day > daysInMonth ? daysInMonth : day}
                  onChange={e => setDay(Number(e.target.value))}
                >
                  {days.map(d => (
                    <option key={d} value={d}>{d}일</option>
                  ))}
                </select>
                {errors.day && <p className="text-red-400 text-xs mt-1">{errors.day}</p>}
              </div>
            </div>
          </div>

          {/* 태어난 시간 */}
          <div className="glass-card p-5">
            <label className="block text-white/70 text-sm mb-2 font-medium">
              태어난 시간 <span className="text-white/30 text-xs">(12간지)</span>
            </label>
            <select
              className="select-field"
              value={birthHour}
              onChange={e => setBirthHour(e.target.value)}
            >
              {TIME_SLOTS.map(slot => (
                <option key={slot.value} value={slot.value}>{slot.label}</option>
              ))}
            </select>
          </div>

          {/* 태어난 지역 */}
          <div className="glass-card p-5">
            <label className="block text-white/70 text-sm mb-2 font-medium">
              태어난 지역 <span className="text-white/30 text-xs">(선택)</span>
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="예: 서울, 부산, 대구..."
              value={birthplace}
              onChange={e => setBirthplace(e.target.value)}
              maxLength={50}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-gold w-full py-4 text-base font-bold flex items-center justify-center gap-2"
          >
            <span>✨</span>
            사주 분석 시작
            <span>✨</span>
          </button>

          <p className="text-center text-white/30 text-xs pb-4">
            분석에는 약 10~30초가 소요될 수 있습니다
          </p>
        </form>
      </div>
    </div>
  );
}
