import { useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { SajuResult } from '../types/saju.types';

const SYSTEM_PROMPT = `당신은 30년 경력의 사주명리학 전문가입니다.
사주팔자(년주·월주·일주·시주)를 바탕으로 천간(天干)과 지지(地支),
음양오행(陰陽五行) 이론을 적용하여 정확하고 상세한 운세를 분석합니다.

분석 원칙:
- 사주의 강약(强弱)과 용신(用神)을 파악하여 분석
- 긍정적 측면과 주의사항을 균형 있게 제시
- 과학적 근거보다는 전통 명리학 이론에 기반
- 결과는 반드시 JSON 형식으로 반환

반환 JSON 형식:
{
  "총운": { "score": 1~5 숫자, "analysis": "상세 분석 텍스트 (300자 이상)" },
  "재산운": { "score": 1~5 숫자, "analysis": "상세 분석 텍스트 (300자 이상)" },
  "연애운": { "score": 1~5 숫자, "analysis": "상세 분석 텍스트 (300자 이상)" },
  "사업운": { "score": 1~5 숫자, "analysis": "상세 분석 텍스트 (300자 이상)" },
  "건강운": { "score": 1~5 숫자, "analysis": "상세 분석 텍스트 (300자 이상)" },
  "행운가이드": { "score": 5, "analysis": "행운색상, 행운숫자, 행운방향, 종합조언 포함 (300자 이상)" }
}

JSON만 반환하고 다른 텍스트는 포함하지 마세요.`;

function buildUserPrompt(data: {
  name: string;
  gender: string;
  year: number;
  month: number;
  day: number;
  birthHour: string;
  calendarType: string;
  birthplace: string;
}): string {
  return `다음 사주 정보를 분석해주세요:
- 이름: ${data.name || '익명'}
- 성별: ${data.gender}
- 생년월일: ${data.year}년 ${data.month}월 ${data.day}일 (${data.calendarType})
- 태어난 시간: ${data.birthHour === '모름' ? '시간 모름' : data.birthHour + ' (12간지)'}
- 출생지: ${data.birthplace || '미입력'}

위 정보를 바탕으로 사주팔자를 계산하고,
각 운세 카테고리별로 최소 300자 이상의 상세한 분석을 JSON으로 제공해주세요.
현재 대운(大運)과 세운(歲運)도 반영하여 올해의 운세를 중심으로 분석해주세요.`;
}

function parseJsonFromText(text: string): SajuResult {
  // Try direct parse
  try {
    return JSON.parse(text) as SajuResult;
  } catch {
    // Extract JSON from markdown code blocks
    const match = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (match) {
      return JSON.parse(match[1].trim()) as SajuResult;
    }
    // Try to find raw JSON object
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as SajuResult;
    }
    throw new Error('JSON 파싱 실패');
  }
}

function mapApiError(error: unknown): string {
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.includes('API_KEY_INVALID') || msg.includes('invalid') || msg.includes('API key')) {
    return 'API Key가 올바르지 않습니다. 다시 확인해주세요.';
  }
  if (msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED')) {
    return '오늘의 API 사용량을 초과했습니다.';
  }
  if (msg.includes('fetch') || msg.includes('network') || msg.includes('ENOTFOUND')) {
    return '네트워크 연결을 확인해주세요.';
  }
  if (msg === 'JSON 파싱 실패') {
    return 'AI 응답을 파싱하는데 실패했습니다. 다시 시도해주세요.';
  }
  return `오류가 발생했습니다: ${msg}`;
}

export function useGemini() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SajuResult | null>(null);
  const [streamText, setStreamText] = useState<Record<string, string>>({});
  const [isStreaming, setIsStreaming] = useState(false);

  const analyze = useCallback(async (
    apiKey: string,
    formData: {
      name: string;
      gender: string;
      year: number;
      month: number;
      day: number;
      birthHour: string;
      calendarType: string;
      birthplace: string;
    }
  ) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setStreamText({});

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });

      const fullPrompt = `${SYSTEM_PROMPT}\n\n${buildUserPrompt(formData)}`;

      // Try streaming first
      try {
        const streamResult = await model.generateContentStream(fullPrompt);
        setIsStreaming(true);

        let fullText = '';
        for await (const chunk of streamResult.stream) {
          const chunkText = chunk.text();
          fullText += chunkText;
          // Show partial streaming in UI
          setStreamText({ _raw: fullText });
        }

        setIsStreaming(false);
        const parsed = parseJsonFromText(fullText);
        setResult(parsed);
      } catch (streamErr) {
        // Fallback to non-streaming
        const response = await model.generateContent(fullPrompt);
        const text = response.response.text();
        const parsed = parseJsonFromText(text);
        setResult(parsed);
      }
    } catch (err) {
      setError(mapApiError(err));
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setStreamText({});
    setIsStreaming(false);
  }, []);

  return { isLoading, error, result, streamText, isStreaming, analyze, reset };
}
