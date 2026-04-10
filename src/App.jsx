import { useState, useCallback, useEffect } from "react";
import Header from "./components/Layout/Header";
import MarkdownEditor from "./components/Editor/MarkdownEditor";
import SlidePreview from "./components/Slide/SlidePreview";
import SlideThumbnail from "./components/Slide/SlideThumbnail";
import PresentationMode from "./components/Presenter/PresentationMode";
import PresenterMode from "./components/Presenter/PresenterMode";
import ShareModal from "./components/Layout/ShareModal";
import ThemeSelector from "./components/Layout/ThemeSelector";
import { parseSlides } from "./utils/parseSlides";
import { useSlideNavigation } from "./hooks/useSlideNavigation";
import { useKeyboardNavigation } from "./hooks/useKeyboardNavigation";
import { useTheme } from "./hooks/useTheme";
import { loadFromURL } from "./utils/urlShare";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  const initial = loadFromURL();

  const [markdown, setMarkdown] = useState(initial.markdown || sampleMarkdown);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const [presenterMode, setPresenterMode] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const theme = useTheme();
  const slides = parseSlides(markdown);
  const nav = useSlideNavigation(slides.length);

  useEffect(() => {
    if (initial.markdown && initial.slideIndex > 0) {
      nav.goTo(initial.slideIndex);
    }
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
    if (slides.length > 0) setPresentationMode(true);
  }, [slides.length]);

  const handleExitPresentation = useCallback(() => {
    setPresentationMode(false);
  }, []);

  const handlePresenterMode = useCallback(() => {
    if (slides.length > 0) setPresenterMode(true);
  }, [slides.length]);

  const handleExitPresenter = useCallback(() => {
    setPresenterMode(false);
  }, []);

  const handleShare = useCallback(() => {
    setShowShareModal(true);
  }, []);

  return (
    <div
      className={`h-screen flex flex-col ${theme.editorTheme.bg} ${theme.editorTheme.text}`}
    >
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
          slideTheme={theme.slideTheme}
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
        themeSelector={
          <ThemeSelector
            editorTheme={theme.editorTheme}
            slideTheme={theme.slideTheme}
            editorThemes={theme.editorThemes}
            slideThemes={theme.slideThemes}
            onEditorThemeChange={theme.setEditorTheme}
            onSlideThemeChange={theme.setSlideTheme}
          />
        }
      />

      <div className="flex-1 flex overflow-hidden">
        <div className={`w-1/2 border-r ${theme.editorTheme.border}`}>
          <MarkdownEditor
            value={markdown}
            onChange={setMarkdown}
            editorTheme={theme.editorTheme}
          />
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
            slideTheme={theme.slideTheme}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
