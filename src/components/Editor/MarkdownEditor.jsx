import { useRef, useState, useEffect } from "react";

function MarkdownEditor({ value, onChange }) {
  const textareaRef = useRef(null);
  const lineNumberRef = useRef(null);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    setLineCount(value.split("\n").length);
  }, [value]);

  const handleScroll = () => {
    if (lineNumberRef.current && textareaRef.current) {
      lineNumberRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const lines = value.split("\n");

  const getLineStyle = (line) => {
    const trimmed = line.trim();
    if (trimmed === "---") return "text-blue-500 font-bold";
    if (trimmed === "???") return "text-yellow-500 font-bold";
    return "";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400 flex items-center justify-between">
        <span>📝 마크다운 에디터</span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600 flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-blue-500" />
            <span>슬라이드 구분</span>
            <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 ml-2" />
            <span>발표자 노트</span>
          </span>
          <span className="text-xs text-gray-600">{lineCount}줄</span>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        {/* 라인 번호 */}
        <div
          ref={lineNumberRef}
          className="w-12 bg-gray-900 text-gray-600 text-sm font-mono text-right pr-2 py-4 overflow-hidden select-none shrink-0"
        >
          {lines.map((line, i) => (
            <div key={i} className={`leading-6 ${getLineStyle(line)}`}>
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
          placeholder={`마크다운을 입력하세요...\n\n---  →  슬라이드 구분\n???  →  발표자 노트 시작`}
          spellCheck={false}
        />
      </div>
    </div>
  );
}

export default MarkdownEditor;
