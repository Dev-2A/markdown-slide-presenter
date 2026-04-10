import { useState } from "react";
import Header from "./components/Layout/Header";
import MarkdownEditor from "./components/Editor/MarkdownEditor";
import SlidePreview from "./components/Slide/SlidePreview";
import { parseSlides } from "./utils/parseSlides";
import sampleMarkdown from "./data/sampleMarkdown";

function App() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = parseSlides(markdown);

  const handlePresent = () => {
    // Step 9에서 구현
    console.log("프레젠테이션 모드");
  };

  const handlePresenterMode = () => {
    // Step 10에서 구현
    console.log("발표자 모드");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-gray-100">
      <Header
        onPresent={handlePresent}
        onPresenterMode={handlePresenterMode}
        slideCount={slides.length}
        currentSlide={currentSlide}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* 왼쪽: 에디터 */}
        <div className="w-1/2 border-r border-gray-800">
          <MarkdownEditor value={markdown} onChange={setMarkdown} />
        </div>

        {/* 오른쪽: 슬라이드 미리보기 */}
        <div className="w-1/2">
          <SlidePreview slides={slides} currentSlide={currentSlide} />
        </div>
      </div>
    </div>
  );
}

export default App;
