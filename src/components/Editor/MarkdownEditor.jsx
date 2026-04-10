function MarkdownEditor({ value, onChange }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400">
        📝 마크다운 에디터
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 w-full p-4 bg-gray-950 text-gray-100 font-mono text-sm resize-none outline-none placeholder-gray-600"
        placeholder="마크다운을 입력하세요... (---로 슬라이드 구분)"
        spellCheck={false}
      />
    </div>
  );
}

export default MarkdownEditor;
