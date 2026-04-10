function Header({
  onPresent,
  onPresenterMode,
  onShare,
  slideCount,
  currentSlide,
  showThumbnails,
  onToggleThumbnails,
  isMobile,
  mobileView,
  onMobileViewChange,
  themeSelector,
}) {
  return (
    <header className="flex items-center justify-between px-3 py-2 bg-gray-900 border-b border-gray-800 gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <h1 className="text-base font-bold text-gray-100 whitespace-nowrap">
          🎬 <span className="hidden sm:inline">Markdown Slide Presenter</span>
          <span className="sm:hidden">MSP</span>
        </h1>
        {slideCount > 0 && (
          <span className="text-xs text-gray-500 whitespace-nowrap">
            {currentSlide + 1}/{slideCount}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {/* 모바일: 에디터/미리보기 전환 */}
        {isMobile && (
          <div className="flex bg-gray-800 rounded-md overflow-hidden mr-1">
            <button
              onClick={() => onMobileViewChange("editor")}
              className={`px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                mobileView === "editor"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-gray-300"
              }`}
            >
              📝
            </button>
            <button
              onClick={() => onMobileViewChange("preview")}
              className={`px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                mobileView === "preview"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-gray-300"
              }`}
            >
              👁️
            </button>
          </div>
        )}

        {/* 데스크톱 전용: 썸네일 토글 */}
        {!isMobile && (
          <button
            onClick={onToggleThumbnails}
            className={`
              px-2.5 py-1.5 text-sm rounded-md transition-colors cursor-pointer
              ${
                showThumbnails
                  ? "bg-gray-700 text-gray-200"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }
            `}
            title="슬라이드 목록 토글"
          >
            🗂️
          </button>
        )}

        {themeSelector}

        <button
          onClick={onShare}
          className="px-2.5 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors cursor-pointer"
          title="슬라이드 공유"
        >
          🔗<span className="hidden md:inline ml-1">공유</span>
        </button>

        {/* 데스크톱 전용: 발표자 모드 */}
        {!isMobile && (
          <button
            onClick={onPresenterMode}
            className="px-2.5 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors cursor-pointer"
          >
            🎙️<span className="hidden lg:inline ml-1">발표자 모드</span>
          </button>
        )}

        <button
          onClick={onPresent}
          className="px-2.5 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-md transition-colors cursor-pointer"
        >
          ▶️<span className="hidden md:inline ml-1">프레젠테이션</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
