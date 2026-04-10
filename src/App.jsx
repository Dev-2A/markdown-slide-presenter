import { useState, useCallback } from "react";
import Header from "./components/Layout/Header";
import MarkdownEditor from "./components/Editor/MarkdownEditor";
import SlidePreview from "./components/Slide/SlidePreview";
import SlideThumbnail from "./components/Slide/SlideThumbnail";
import PresentationMode from "./components/Presenter/PresentationMode";
import PresenterMode from "./components/Presenter/PresenterMode";
import { parseSlides } from "./utils/parseSlides";
import { useSlideNavigation } from "./hooks/useSlideNavigation";
import { useKeyboardNavigation } from "./hooks/useKeyboardNavigation";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const [presenterMode, setPresenterMode] = useState(false);

  const slides = parseSlides(markdown);
  const nav = useSlideNavigation(slides.length);

  const isOverlay = presentationMode || presenterMode;

  useKeyboardNavigation({
    goNext: nav.goNext,
    goPrev: nav.goPrev,
    goFirst: nav.goFirst,
    goLast: nav.goLast,
    enabled: !isOverlay,
  });

  const handlePresent = useCallback(() => {
    if (slides.length > 0) {
      setPresentationMode(true);
    }
  }, [slides.length]);

  const handleExitPresentation = useCallback(() => {
    setPresentationMode(false);
  }, []);

  const handlePresenterMode = useCallback(() => {
    if (slides.length > 0) {
      setPresenterMode(true);
    }
  }, [slides.length]);

  const handleExitPresenter = useCallback(() => {
    setPresenterMode(false);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-gray-100">
      {/* 프레젠테이션 모드 */}
      {presentationMode && (
        <PresentationMode
          slides={slides}
          currentSlide={nav.currentSlide}
          onNext={nav.goNext}
          onPrev={nav.goPrev}
          onGoTo={nav.goTo}
          isFirst={nav.isFirst}
          isLast={nav.isLast}
          onExit={handleExitPresentation}
        />
      )}

      {/* 발표자 모드 */}
      {presenterMode && (
        <PresenterMode
          slides={slides}
          currentSlide={nav.currentSlide}
          onNext={nav.goNext}
          onPrev={nav.goPrev}
          onGoTo={nav.goTo}
          isFirst={nav.isFirst}
          isLast={nav.isLast}
          onExit={handleExitPresenter}
        />
      )}

      <Header
        onPresent={handlePresent}
        onPresenterMode={handlePresenterMode}
        slideCount={slides.length}
        currentSlide={nav.currentSlide}
        showThumbnails={showThumbnails}
        onToggleThumbnails={() => setShowThumbnails((v) => !v)}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2 border-r border-gray-800">
          <MarkdownEditor value={markdown} onChange={setMarkdown} />
        </div>

        {showThumbnails && (
          <div className="w-52 shrink-0">
            <SlideThumbnail
              slides={slides}
              currentSlide={nav.currentSlide}
              onGoTo={nav.goTo}
            />
          </div>
        )}

        <div className="flex-1">
          <SlidePreview
            slides={slides}
            currentSlide={nav.currentSlide}
            onNext={nav.goNext}
            onPrev={nav.goPrev}
            onGoTo={nav.goTo}
            isFirst={nav.isFirst}
            isLast={nav.isLast}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
