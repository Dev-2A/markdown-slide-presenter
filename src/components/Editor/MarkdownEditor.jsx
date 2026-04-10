import { useRef, useState, useEffect } from "react";

function MarkdownEditor({ value, onChange }) {
  const textareaRef = useRef(null);
  const lineNumberRef = useRef(null);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    const lines = value.split("\n");
    setLineCount(lines.length);
  }, [value]);

  const handleScroll = () => {
    if (lineNumberRef.current && textareaRef.current) {
      lineNumberRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const lines = value.split("\n");

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400 flex items-center justify-between">
        <span>📝 마크다운 에디터</span>
        <span className="text-xs text-gray-600">{lineCount}줄</span>
      </div>
      <div className="flex-1 flex overflow-hidden">
        {/* 라인 번호 */}
        <div
          ref={lineNumberRef}
          className="w-12 bg-gray-900 text-gray-600 text-sm font-mono text-right pr-2 py-4 overflow-hidden select-none shrink-0"
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className={`leading-6 ${line.trim() === "---" ? "text-blue-500 font-bold" : ""}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* 텍스트 에디터 */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          className="flex-1 w-full p-4 bg-gray-950 text-gray-100 font-mono text-sm leading-6 resize-none outline-none placeholder-gray-600"
          placeholder="마크다운을 입력하세요... (---로 슬라이드 구분)"
          spellCheck={false}
        />
      </div>
    </div>
  );
}

export default MarkdownEditor;
