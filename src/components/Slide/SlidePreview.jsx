function SlidePreview({ slides, currentSlide }) {
  const content = slides[currentSlide] || "";

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400">
        👁️ 슬라이드 미리보기
      </div>
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
        <div className="w-full max-w-2xl">
          {content ? (
            <div className="text-gray-300 whitespace-pre-wrap">{content}</div>
          ) : (
            <p className="text-gray-600 text-center">
              마크다운을 입력하면 슬라이드가 여기에 표시됩니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SlidePreview;
