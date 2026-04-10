import { useEffect } from "react";
import MarkdownRenderer from "../Slide/MarkdownRenderer";
import { useTimer } from "../../hooks/useTimer";
import { useKeyboardNavigation } from "../../hooks/useKeyboardNavigation";

function PresenterMode({
  slides,
  currentSlide,
  onNext,
  onPrev,
  onGoTo,
  isFirst,
  isLast,
  onExit,
}) {
  const timer = useTimer();

  // 진입 시 타이머 자동 시작
  useEffect(() => {
    timer.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useKeyboardNavigation({
    goNext: onNext,
    goPrev: onPrev,
    goFirst: () => onGoTo(0),
    goLast: () => onGoTo(slides.length - 1),
    enabled: true,
  });

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onExit]);

  const slide = slides[currentSlide];
  const nextSlide = slides[currentSlide + 1];
  const progress =
    slides.length > 0 ? ((currentSlide + 1) / slides.length) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 bg-gray-950 flex flex-col">
      {/* 상단 바 */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-gray-100">
            🎙️ 발표자 모드
          </span>
          <span className="text-sm text-gray-500">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        {/* 타이머 */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-1.5">
            <span className="text-2xl font-mono text-white tracking-wider">
              {timer.formatted}
            </span>
            <button
              onClick={timer.toggle}
              className="px-2 py-1 text-xs rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors cursor-pointer"
            >
              {timer.isRunning ? "⏸️" : "▶️"}
            </button>
            <button
              onClick={timer.reset}
              className="px-2 py-1 text-xs rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors cursor-pointer"
            >
              🔄
            </button>
          </div>

          <button
            onClick={onExit}
            className="px-3 py-1.5 text-sm bg-red-600/80 hover:bg-red-500 text-white rounded-md transition-colors cursor-pointer"
          >
            ✕ 종료
          </button>
        </div>
      </div>

      {/* 메인 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 현재 슬라이드 (큰 화면) */}
        <div className="flex-1 flex flex-col border-r border-gray-800">
          <div className="px-3 py-1.5 bg-gray-900/50 text-xs text-gray-500 border-b border-gray-800 shrink-0">
            현재 슬라이드
          </div>
          <div className="flex-1 flex items-center justify-center p-6 overflow-auto">
            <div
              key={currentSlide}
              className="slide-enter w-full max-w-3xl bg-gray-900/50 rounded-xl p-8 border border-gray-800/50"
            >
              {slide ? (
                <MarkdownRenderer content={slide.content} />
              ) : (
                <p className="text-gray-600 text-center">빈 슬라이드</p>
              )}
            </div>
          </div>
        </div>

        {/* 오른쪽 패널: 다음 슬라이드 + 노트 */}
        <div className="w-80 lg:w-96 shrink-0 flex flex-col">
          {/* 다음 슬라이드 미리보기 */}
          <div className="flex-1 flex flex-col border-b border-gray-800">
            <div className="px-3 py-1.5 bg-gray-900/50 text-xs text-gray-500 border-b border-gray-800 shrink-0">
              다음 슬라이드
            </div>
            <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
              {nextSlide ? (
                <div className="w-full opacity-70 scale-90">
                  <MarkdownRenderer content={nextSlide.content} />
                </div>
              ) : (
                <p className="text-gray-600 text-sm text-center">
                  마지막 슬라이드입니다
                </p>
              )}
            </div>
          </div>

          {/* 발표자 노트 */}
          <div className="h-48 shrink-0 flex flex-col">
            <div className="px-3 py-1.5 bg-gray-900/50 text-xs text-gray-500 border-b border-gray-800 shrink-0">
              📝 발표자 노트
            </div>
            <div className="flex-1 p-4 overflow-auto">
              {slide?.note ? (
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {slide.note}
                </p>
              ) : (
                <p className="text-gray-600 text-sm italic">
                  이 슬라이드에 발표자 노트가 없습니다.
                  <br />
                  <span className="text-xs text-gray-700 mt-1 block">
                    슬라이드 아래에{" "}
                    <code className="bg-gray-800 px-1 rounded">???</code>{" "}
                    구분자를 추가하면 노트를 작성할 수 있습니다.
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 하단 네비게이션 */}
      <div className="shrink-0 flex items-center justify-between px-4 py-2 bg-gray-900 border-t border-gray-800">
        <button
          onClick={onPrev}
          disabled={isFirst}
          className="px-4 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed text-gray-300 rounded-md transition-colors cursor-pointer"
        >
          ◀ 이전
        </button>

        {/* 프로그레스 바 */}
        <div className="flex-1 mx-6 h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          onClick={onNext}
          disabled={isLast}
          className="px-4 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed text-gray-300 rounded-md transition-colors cursor-pointer"
        >
          다음 ▶
        </button>
      </div>
    </div>
  );
}

export default PresenterMode;
