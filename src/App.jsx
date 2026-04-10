import { useState } from "react";
import Header from "./components/Layout/Header";
import MarkdownEditor from "./components/Editor/MarkdownEditor";
import SlidePreview from "./components/Slide/SlidePreview";
import { parseSlides } from "./utils/parseSlides";
import { useSlideNavigation } from "./hooks/useSlideNavigation";
import { useKeyboardNavigation } from "./hooks/useKeyboardNavigation";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);

  const slides = parseSlides(markdown);
  const nav = useSlideNavigation(slides.length);

  useKeyboardNavigation({
    goNext: nav.goNext,
    goPrev: nav.goPrev,
    goFirst: nav.goFirst,
    goLast: nav.goLast,
    enabled: true,
  });

  const handlePresent = () => {
    console.log("프레젠테이션 모드");
  };

  const handlePresenterMode = () => {
    console.log("발표자 모드");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-gray-100">
      <Header
        onPresent={handlePresent}
        onPresenterMode={handlePresenterMode}
        slideCount={slides.length}
        currentSlide={nav.currentSlide}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2 border-r border-gray-800">
          <MarkdownEditor value={markdown} onChange={setMarkdown} />
        </div>

        <div className="w-1/2">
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
