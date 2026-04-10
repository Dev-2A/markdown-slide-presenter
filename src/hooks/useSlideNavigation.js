import { useState, useCallback, useEffect } from "react";

export function useSlideNavigation(slideCount) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 슬라이드 수가 줄어들면 인덱스 보정
  useEffect(() => {
    if (currentSlide >= slideCount && slideCount > 0) {
      setCurrentSlide(slideCount - 1);
    }
  }, [slideCount, currentSlide]);

  const goTo = useCallback(
    (index) => {
      if (index >= 0 && index < slideCount) {
        setCurrentSlide(index);
      }
    },
    [slideCount],
  );

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slideCount - 1));
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, [slideCount]);

  const goFirst = useCallback(() => setCurrentSlide(0), []);
  const goLast = useCallback(
    () => setCurrentSlide(slideCount - 1),
    [slideCount],
  );

  return {
    currentSlide,
    goTo,
    goNext,
    goPrev,
    goFirst,
    goLast,
    isFirst: currentSlide === 0,
    isLast: currentSlide === slideCount - 1,
  };
}
