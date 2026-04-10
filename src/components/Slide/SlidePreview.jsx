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
  const slide = slides[currentSlide];

  return (
    <div className="flex flex-col h-full">
      {/* 상단 바 */}
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400 flex items-center justify-between">
        <span>👁️ 슬라이드 미리보기</span>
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
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto bg-gray-950">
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
