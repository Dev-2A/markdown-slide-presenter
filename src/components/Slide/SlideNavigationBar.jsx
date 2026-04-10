function SlideNavigationBar({ slides, currentSlide, onGoTo }) {
  if (slides.length === 0) return null;

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="px-4 py-3 bg-gray-900 border-t border-gray-800">
      {/* 프로그레스 바 */}
      <div className="w-full h-1 bg-gray-800 rounded-full mb-3 overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 도트 인디케이터 */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => onGoTo(index)}
            className={`
              w-2.5 h-2.5 rounded-full transition-all duration-200 cursor-pointer
              ${
                index === currentSlide
                  ? "bg-blue-500 scale-125 shadow-[0_0_6px_rgba(59,130,246,0.5)]"
                  : "bg-gray-700 hover:bg-gray-500"
              }
            `}
            title={`슬라이드 ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default SlideNavigationBar;
