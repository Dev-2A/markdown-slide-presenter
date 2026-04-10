import { useRef, useEffect } from "react";
import MarkdownRenderer from "../Slide/MarkdownRenderer";
import { useFullscreen } from "../../hooks/useFullscreen";
import { useKeyboardNavigation } from "../../hooks/useKeyboardNavigation";

function PresentationMode({
  slides,
  currentSlide,
  onNext,
  onPrev,
  onGoTo,
  isFirst,
  isLast,
  onExit,
}) {
  const containerRef = useRef(null);
  const { isFullscreen, enterFullscreen } = useFullscreen();

  // 마운트 시 전체화면 진입
  useEffect(() => {
    if (containerRef.current) {
      enterFullscreen(containerRef.current);
    }
  }, [enterFullscreen]);

  // 전체화면 해제 시 프레젠테이션 종료
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        onExit();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [onExit]);

  // 키보드 네비게이션
  useKeyboardNavigation({
    goNext: onNext,
    goPrev: onPrev,
    goFirst: () => onGoTo(0),
    goLast: () => onGoTo(slides.length - 1),
    enabled: true,
  });

  // Escape, F 키 처리
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onExit();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onExit]);

  const slide = slides[currentSlide];
  const progress =
    slides.length > 0 ? ((currentSlide + 1) / slides.length) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-gray-950 flex flex-col cursor-none"
      onClick={(e) => {
        // 화면 좌측 클릭: 이전, 우측 클릭: 다음
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        if (clickX < rect.width / 3) {
          onPrev();
        } else {
          onNext();
        }
      }}
      onMouseMove={() => {
        const el = containerRef.current;
        if (!el) return;
        el.style.cursor = 'default';
        clearTimeout(window._cursorHideTimer);
        window._cursorHideTimer = setTimeout(() => {
          if (el) el.style.cursor = 'none';
        }, 2000);
      }}
    >
      {/* 슬라이드 콘텐츠 */}
      <div className="flex-1 flex items-center justify-center p-12 overflow-auto">
        <div key={currentSlide} className="slide-enter w-full max-w-5xl">
          {slide ? (
            <div className="presentation-scale">
              <MarkdownRenderer content={slide.content} />
            </div>
          ) : (
            <p className="text-gray-600 text-center text-2xl">빈 슬라이드</p>
          )}
        </div>
      </div>

      {/* 하단 프로그레스 바 + 슬라이드 번호 */}
      <div className="shrink-0">
        {/* 슬라이드 번호 */}
        <div className="flex items-center justify-between px-6 py-2">
          <div />
          <span className="text-sm text-gray-600">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        {/* 프로그레스 바 */}
        <div className="w-full h-1 bg-gray-900">
          <div
            className="h-full bg-blue-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default PresentationMode;
