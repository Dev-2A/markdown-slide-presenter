function Header({
  onPresent,
  onPresenterMode,
  onShare,
  slideCount,
  currentSlide,
  showThumbnails,
  onToggleThumbnails,
  themeSelector,
}) {
  return (
    <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-gray-100">
          🎬 Markdown Slide Presenter
        </h1>
        {slideCount > 0 && (
          <span className="text-sm text-gray-500">
            {currentSlide + 1} / {slideCount} 슬라이드
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggleThumbnails}
          className={`
            px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer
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
        {themeSelector}
        <button
          onClick={onShare}
          className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors cursor-pointer"
          title="슬라이드 공유"
        >
          🔗 공유
        </button>
        <button
          onClick={onPresenterMode}
          className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors cursor-pointer"
        >
          🎙️ 발표자 모드
        </button>
        <button
          onClick={onPresent}
          className="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-md transition-colors cursor-pointer"
        >
          ▶️ 프레젠테이션
        </button>
      </div>
    </header>
  );
}

export default Header;
