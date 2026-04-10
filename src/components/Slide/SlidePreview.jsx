import { useState } from "react";
import MarkdownRenderer from "./MarkdownRenderer";
import SlideNavigationBar from "./SlideNavigationBar";

function SlidePreview({
  slides,
  currentSlide,
  onNext,
  onPrev,
  onGoTo,
  isFirst,
  isLast,
}) {
  const [showNotes, setShowNotes] = useState(false);
  const slide = slides[currentSlide];
  const hasAnyNotes = slides.some((s) => s.note);

  return (
    <div className="flex flex-col h-full">
      {/* 상단 바 */}
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span>👁️ 슬라이드 미리보기</span>
          {hasAnyNotes && (
            <button
              onClick={() => setShowNotes((v) => !v)}
              className={`
                px-2 py-0.5 rounded text-xs transition-colors cursor-pointer
                ${
                  showNotes
                    ? "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30"
                    : "bg-gray-800 text-gray-500 hover:text-gray-400"
                }
              `}
              title="발표자 노트 표시/숨기기"
            >
              📝 노트
            </button>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className="px-2 py-0.5 rounded text-xs bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            ◀
          </button>
          <span className="text-xs text-gray-500 min-w-16 text-center">
            {slides.length > 0
              ? `${currentSlide + 1} / ${slides.length}`
              : "0 / 0"}
          </span>
          <button
            onClick={onNext}
            disabled={isLast}
            className="px-2 py-0.5 rounded text-xs bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            ▶
          </button>
        </div>
      </div>

      {/* 슬라이드 렌더링 영역 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div
          className={`flex-1 flex items-center justify-center p-8 overflow-auto bg-gray-950 ${showNotes && slide?.note ? "" : ""}`}
        >
          <div
            key={currentSlide}
            className="slide-enter w-full max-w-3xl bg-gray-900/50 rounded-2xl p-10 min-h-100 flex flex-col justify-center border border-gray-800/50 shadow-2xl"
          >
            {slide ? (
              <MarkdownRenderer content={slide.content} />
            ) : (
              <p className="text-gray-600 text-center text-lg">
                마크다운을 입력하면 슬라이드가 여기에 표시됩니다.
              </p>
            )}
          </div>
        </div>

        {/* 발표자 노트 미리보기 */}
        {showNotes && (
          <div className="shrink-0 border-t border-yellow-600/20 bg-yellow-950/10">
            <div className="px-4 py-3 max-h-36 overflow-auto">
              {slide?.note ? (
                <div className="flex items-start gap-2">
                  <span className="text-yellow-500 shrink-0">📝</span>
                  <p className="text-sm text-yellow-200/70 leading-relaxed whitespace-pre-wrap">
                    {slide.note}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-600 italic">
                  이 슬라이드에 발표자 노트가 없습니다.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 하단 네비게이션 바 */}
      <SlideNavigationBar
        slides={slides}
        currentSlide={currentSlide}
        onGoTo={onGoTo}
      />
    </div>
  );
}

export default SlidePreview;
