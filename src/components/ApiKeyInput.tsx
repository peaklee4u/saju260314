import { useState } from 'react';
import { FiEye, FiEyeOff, FiKey, FiExternalLink } from 'react-icons/fi';

interface ApiKeyInputProps {
  onSubmit: (apiKey: string) => void;
}

export default function ApiKeyInput({ onSubmit }: ApiKeyInputProps) {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = apiKey.trim();

    if (!trimmed) {
      setError('API Key를 입력해주세요.');
      return;
    }
    if (!trimmed.startsWith('AIza') || trimmed.length < 30) {
      setError('유효하지 않은 API Key 형식입니다. "AIza"로 시작하는 키를 입력해주세요.');
      return;
    }

    setError('');
    setIsValidating(true);

    // Small delay for UX feedback
    await new Promise(r => setTimeout(r, 400));
    setIsValidating(false);
    onSubmit(trimmed);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-900/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-7xl mb-4 animate-pulse">☯</div>
          <h1 className="text-4xl font-bold mb-2"
              style={{ background: 'linear-gradient(135deg, #f0c040, #9b59b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            사주명리
          </h1>
          <p className="text-white/50 text-sm tracking-widest">AI 사주 분석 · 運命鑑定</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-purple-500/20">
              <FiKey className="text-yellow-400 text-xl" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-lg">Gemini API Key 입력</h2>
              <p className="text-white/40 text-xs">분석에 사용할 Google AI API 키를 입력하세요</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                className="input-field pr-12"
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={e => { setApiKey(e.target.value); setError(''); }}
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors"
                onClick={() => setShowKey(v => !v)}
                tabIndex={-1}
              >
                {showKey ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-sm flex items-center gap-2">
                <span>⚠</span> {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isValidating || !apiKey.trim()}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
            >
              {isValidating ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  확인 중...
                </>
              ) : (
                '사주 분석 시작하기 →'
              )}
            </button>
          </form>

          {/* Info box */}
          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-white/50 text-xs leading-relaxed">
              🔒 입력한 API Key는 브라우저 세션에만 임시 저장되며,
              외부 서버로 전송되지 않습니다.
              페이지를 닫으면 자동 삭제됩니다.
            </p>
          </div>

          {/* External link */}
          <div className="mt-4 text-center">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-yellow-400/70 hover:text-yellow-400 text-xs transition-colors"
            >
              <FiExternalLink className="text-xs" />
              Google AI Studio에서 API Key 발급받기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
