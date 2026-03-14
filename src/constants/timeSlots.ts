import type { TimeSlot } from '../types/saju.types';

export const TIME_SLOTS: TimeSlot[] = [
  { label: '자시 (子時) 23:00 ~ 01:00', value: '자시', hour: 0 },
  { label: '축시 (丑時) 01:00 ~ 03:00', value: '축시', hour: 2 },
  { label: '인시 (寅時) 03:00 ~ 05:00', value: '인시', hour: 4 },
  { label: '묘시 (卯時) 05:00 ~ 07:00', value: '묘시', hour: 6 },
  { label: '진시 (辰時) 07:00 ~ 09:00', value: '진시', hour: 8 },
  { label: '사시 (巳時) 09:00 ~ 11:00', value: '사시', hour: 10 },
  { label: '오시 (午時) 11:00 ~ 13:00', value: '오시', hour: 12 },
  { label: '미시 (未時) 13:00 ~ 15:00', value: '미시', hour: 14 },
  { label: '신시 (申時) 15:00 ~ 17:00', value: '신시', hour: 16 },
  { label: '유시 (酉時) 17:00 ~ 19:00', value: '유시', hour: 18 },
  { label: '술시 (戌時) 19:00 ~ 21:00', value: '술시', hour: 20 },
  { label: '해시 (亥時) 21:00 ~ 23:00', value: '해시', hour: 22 },
  { label: '모름', value: '모름', hour: -1 },
];

export const CATEGORY_META = [
  {
    key: '총운' as const,
    icon: '🌟',
    label: '총운',
    color: 'from-yellow-400/20 to-yellow-600/10',
    borderColor: 'border-yellow-400/30',
    glowColor: 'shadow-yellow-400/10',
  },
  {
    key: '재산운' as const,
    icon: '💰',
    label: '재산운',
    color: 'from-green-400/20 to-green-600/10',
    borderColor: 'border-green-400/30',
    glowColor: 'shadow-green-400/10',
  },
  {
    key: '연애운' as const,
    icon: '❤️',
    label: '연애운',
    color: 'from-pink-400/20 to-pink-600/10',
    borderColor: 'border-pink-400/30',
    glowColor: 'shadow-pink-400/10',
  },
  {
    key: '사업운' as const,
    icon: '💼',
    label: '사업운',
    color: 'from-blue-400/20 to-blue-600/10',
    borderColor: 'border-blue-400/30',
    glowColor: 'shadow-blue-400/10',
  },
  {
    key: '건강운' as const,
    icon: '🏥',
    label: '건강운',
    color: 'from-cyan-400/20 to-cyan-600/10',
    borderColor: 'border-cyan-400/30',
    glowColor: 'shadow-cyan-400/10',
  },
  {
    key: '행운가이드' as const,
    icon: '🍀',
    label: '행운 가이드',
    color: 'from-purple-400/20 to-purple-600/10',
    borderColor: 'border-purple-400/30',
    glowColor: 'shadow-purple-400/10',
  },
];
