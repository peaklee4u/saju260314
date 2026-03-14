import { useEffect } from 'react';
import { useSajuAnalysis } from './hooks/useSajuAnalysis';
import { useGemini } from './hooks/useGemini';
import ApiKeyInput from './components/ApiKeyInput';
import SajuForm from './components/SajuForm';
import LoadingSkeleton from './components/LoadingSkeleton';
import ResultView from './components/ResultView';

export default function App() {
  const { view, formData, saveApiKey, getApiKey, submitForm, restart } = useSajuAnalysis();
  const { isLoading, error, result, streamText, analyze, reset } = useGemini();

  // Trigger analysis when formData is set (view changes to 'result')
  useEffect(() => {
    if (view === 'result' && formData) {
      const apiKey = getApiKey();
      if (apiKey) {
        analyze(apiKey, formData);
      }
    }
  }, [view, formData]);

  const handleRestart = () => {
    reset();
    restart();
  };

  // View: API Key input
  if (view === 'api-key') {
    return <ApiKeyInput onSubmit={saveApiKey} />;
  }

  // View: Form
  if (view === 'form') {
    return <SajuForm onSubmit={submitForm} />;
  }

  // View: Result
  if (view === 'result') {
    // Loading state
    if (isLoading || (!result && !error)) {
      return <LoadingSkeleton streamText={streamText._raw} />;
    }

    // Error state
    if (error) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md w-full glass-card p-8 text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-white mb-3">분석 중 오류가 발생했습니다</h2>
            <p className="text-white/60 text-sm mb-6 leading-relaxed">{error}</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  reset();
                  if (formData) {
                    const apiKey = getApiKey();
                    if (apiKey) analyze(apiKey, formData);
                  }
                }}
                className="btn-primary py-3"
              >
                다시 시도하기
              </button>
              <button
                onClick={handleRestart}
                className="text-white/40 hover:text-white/70 text-sm transition-colors py-2"
              >
                처음으로 돌아가기
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Success: show results
    if (result && formData) {
      return (
        <ResultView
          formData={formData}
          result={result}
          onRestart={handleRestart}
        />
      );
    }
  }

  return null;
}
