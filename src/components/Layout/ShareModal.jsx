import { useState, useRef, useEffect } from "react";
import { generateShareURL } from "../../utils/urlShare";

function ShareModal({ markdown, currentSlide, onClose }) {
  const [includeSlide, setIncludeSlide] = useState(true);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const shareURL = generateShareURL(markdown, includeSlide ? currentSlide : 0);

  // URL 길이 경고
  const isLongURL = shareURL.length > 8000;

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareURL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      inputRef.current?.select();
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-full max-w-lg mx-4 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">🔗 슬라이드 공유</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-gray-400 mb-4">
          아래 URL을 공유하면 누구나 같은 슬라이드를 볼 수 있습니다.
        </p>

        {/* URL 입력란 */}
        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            value={shareURL}
            readOnly
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 font-mono outline-none focus:border-blue-500"
            onClick={(e) => e.target.select()}
          />
          <button
            onClick={handleCopy}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer shrink-0
              ${
                copied
                  ? "bg-green-600 text-white"
                  : "bg-blue-600 hover:bg-blue-500 text-white"
              }
            `}
          >
            {copied ? "✅ 복사됨" : "📋 복사"}
          </button>
        </div>

        {/* 옵션 */}
        <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer mb-3">
          <input
            type="checkbox"
            checked={includeSlide}
            onChange={(e) => setIncludeSlide(e.target.checked)}
            className="accent-blue-500"
          />
          현재 슬라이드 위치 포함 (슬라이드 {currentSlide + 1})
        </label>

        {/* URL 길이 경고 */}
        {isLongURL && (
          <div className="flex items-start gap-2 p-3 bg-yellow-900/20 border border-yellow-700/30 rounded-lg text-xs text-yellow-400">
            <span>⚠️</span>
            <span>
              마크다운 내용이 많아 URL이 깁니다(
              {Math.round(shareURL.length / 1024)}KB). 일부 브라우저에서 잘릴 수
              있습니다.
            </span>
          </div>
        )}

        {/* URL 정보 */}
        <div className="mt-3 text-xs text-gray-600">
          URL 길이: {shareURL.length.toLocaleString()}자
        </div>
      </div>
    </div>
  );
}

export default ShareModal;
