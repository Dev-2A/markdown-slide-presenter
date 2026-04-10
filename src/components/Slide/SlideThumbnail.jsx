import { getSlideTitle } from "../../utils/parseSlides";

function SlideThumbnail({ slides, currentSlide, onGoTo }) {
  if (slides.length === 0) return null;

  return (
    <div className="flex flex-col h-full bg-gray-900/80 border-r border-gray-800">
      <div className="px-3 py-2 border-b border-gray-800 text-sm text-gray-400 shrink-0">
        🗂️ 슬라이드 목록
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => onGoTo(index)}
            className={`
              w-full text-left rounded-lg p-2.5 transition-all duration-200 cursor-pointer group
              ${
                index === currentSlide
                  ? "bg-blue-600/20 border border-blue-500/50 shadow-[0_0_8px_rgba(59,130,246,0.15)]"
                  : "bg-gray-800/50 border border-transparent hover:bg-gray-800 hover:border-gray-700"
              }
            `}
          >
            {/* 슬라이드 번호 + 제목 */}
            <div className="flex items-start gap-2">
              <span
                className={`
                  shrink-0 w-6 h-6 rounded flex items-center justify-center text-xs font-bold
                  ${
                    index === currentSlide
                      ? "bg-blue-500 text-white"
                      : "bg-gray-700 text-gray-400 group-hover:bg-gray-600"
                  }
                `}
              >
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className={`
                    text-sm font-medium truncate
                    ${index === currentSlide ? "text-blue-300" : "text-gray-300"}
                  `}
                >
                  {getSlideTitle(slide.content)}
                </p>

                {/* 콘텐츠 미리보기 (제목 제외 첫 줄) */}
                <p className="text-xs text-gray-500 truncate mt-0.5">
                  {getPreviewText(slide.content)}
                </p>
              </div>
            </div>

            {/* 발표자 노트 표시 */}
            {slide.note && (
              <div className="mt-1.5 ml-8 flex items-center gap-1 text-xs text-yellow-600/70">
                <span>📝</span>
                <span className="truncate">
                  {slide.note.slice(0, 30)}
                  {slide.note.length > 30 ? "…" : ""}
                </span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * 제목(헤딩)을 제외한 첫 번째 텍스트 줄 추출
 */
function getPreviewText(content) {
  const lines = content.split("\n").filter((l) => l.trim());
  const nonHeading = lines.find((l) => !l.startsWith("#"));
  if (!nonHeading) return "";
  const text = nonHeading.replace(/[*_~`[\]()!]/g, "").trim();
  return text.slice(0, 50) + (text.length > 50 ? "..." : "");
}

export default SlideThumbnail;
