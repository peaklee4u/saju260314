import { useState, useCallback } from 'react';
import type { AppView, SajuFormData } from '../types/saju.types';

const API_KEY_SESSION_KEY = 'saju_gemini_api_key';

export function useSajuAnalysis() {
  const [view, setView] = useState<AppView>('api-key');
  const [formData, setFormData] = useState<SajuFormData | null>(null);

  const saveApiKey = useCallback((key: string) => {
    sessionStorage.setItem(API_KEY_SESSION_KEY, key);
    setView('form');
  }, []);

  const getApiKey = useCallback((): string => {
    return sessionStorage.getItem(API_KEY_SESSION_KEY) ?? '';
  }, []);

  const clearApiKey = useCallback(() => {
    sessionStorage.removeItem(API_KEY_SESSION_KEY);
  }, []);

  const submitForm = useCallback((data: SajuFormData) => {
    setFormData(data);
    setView('result');
  }, []);

  const goBack = useCallback(() => {
    setView('form');
  }, []);

  const restart = useCallback(() => {
    setFormData(null);
    setView('form');
  }, []);

  return {
    view,
    formData,
    saveApiKey,
    getApiKey,
    clearApiKey,
    submitForm,
    goBack,
    restart,
  };
}
