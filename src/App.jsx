import { useState, useCallback, useEffect } from "react";
import Header from "./components/Layout/Header";
import MarkdownEditor from "./components/Editor/MarkdownEditor";
import SlidePreview from "./components/Slide/SlidePreview";
import SlideThumbnail from "./components/Slide/SlideThumbnail";
import PresentationMode from "./components/Presenter/PresentationMode";
import PresenterMode from "./components/Presenter/PresenterMode";
import ShareModal from "./components/Layout/ShareModal";
import { parseSlides } from "./utils/parseSlides";
import { useSlideNavigation } from "./hooks/useSlideNavigation";
import { useKeyboardNavigation } from "./hooks/useKeyboardNavigation";
import { loadFromURL } from "./utils/urlShare";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  // URL에서 마크다운 로드 시도
  const initial = loadFromURL();

  const [markdown, setMarkdown] = useState(initial.markdown || sampleMarkdown);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const [presenterMode, setPresenterMode] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const slides = parseSlides(markdown);
  const nav = useSlideNavigation(slides.length);

  // URL에서 슬라이드 번호 복원
  useEffect(() => {
    if (initial.markdown && initial.slideIndex > 0) {
      nav.goTo(initial.slideIndex);
    }
    // 초기 1회만 실행
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isOverlay = presentationMode || presenterMode;

  useKeyboardNavigation({
    goNext: nav.goNext,
    goPrev: nav.goPrev,
    goFirst: nav.goFirst,
    goLast: nav.goLast,
    enabled: !isOverlay && !showShareModal,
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

  const handleShare = useCallback(() => {
    setShowShareModal(true);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-gray-100">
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

      {showShareModal && (
        <ShareModal
          markdown={markdown}
          currentSlide={nav.currentSlide}
          onClose={() => setShowShareModal(false)}
        />
      )}

      <Header
        onPresent={handlePresent}
        onPresenterMode={handlePresenterMode}
        onShare={handleShare}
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
