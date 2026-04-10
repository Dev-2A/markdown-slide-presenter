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
import { useMediaQuery } from "./hooks/useMediaQuery";
import { loadFromURL } from "./utils/urlShare";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  const initial = loadFromURL();

  const [markdown, setMarkdown] = useState(initial.markdown || sampleMarkdown);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const [presenterMode, setPresenterMode] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  // 모바일에서 에디터/미리보기 전환
  const [mobileView, setMobileView] = useState("preview");

  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const theme = useTheme();
  const slides = parseSlides(markdown);
  const nav = useSlideNavigation(slides.length);

  useEffect(() => {
    if (initial.markdown && initial.slideIndex > 0) {
      nav.goTo(initial.slideIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 모바일에서 썸네일 자동 숨김
  useEffect(() => {
    if (isMobile || isTablet) {
      setShowThumbnails(false);
    }
  }, [isMobile, isTablet]);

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
        isMobile={isMobile}
        mobileView={mobileView}
        onMobileViewChange={setMobileView}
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
        {/* 데스크톱 레이아웃 */}
        {!isMobile ? (
          <>
            <div
              className={`${isTablet ? "w-2/5" : "w-1/2"} border-r ${theme.editorTheme.border}`}
            >
              <MarkdownEditor
                value={markdown}
                onChange={setMarkdown}
                editorTheme={theme.editorTheme}
              />
            </div>

            {showThumbnails && !isTablet && (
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
          </>
        ) : (
          /* 모바일 레이아웃: 에디터/미리보기 전환 */
          <div className="flex-1">
            {mobileView === "editor" ? (
              <MarkdownEditor
                value={markdown}
                onChange={setMarkdown}
                editorTheme={theme.editorTheme}
              />
            ) : (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
