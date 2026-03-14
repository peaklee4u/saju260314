export type CalendarType = '양력' | '음력';
export type Gender = '남' | '여';

export interface TimeSlot {
  label: string;
  value: string;
  hour: number;
}

export interface SajuFormData {
  name: string;
  gender: Gender;
  year: number;
  month: number;
  day: number;
  birthHour: string;
  calendarType: CalendarType;
  birthplace: string;
}

export interface CategoryResult {
  score: number;   // 1-5
  analysis: string;
}

export interface SajuResult {
  총운: CategoryResult;
  재산운: CategoryResult;
  연애운: CategoryResult;
  사업운: CategoryResult;
  건강운: CategoryResult;
  행운가이드: CategoryResult;
}

export type AppView = 'api-key' | 'form' | 'result';

export interface CategoryMeta {
  key: keyof SajuResult;
  icon: string;
  label: string;
  color: string;
  borderColor: string;
}
