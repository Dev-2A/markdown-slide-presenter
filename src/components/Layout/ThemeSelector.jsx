import { useState, useRef, useEffect } from "react";

function ThemeSelector({
  editorTheme,
  slideTheme,
  editorThemes,
  slideThemes,
  onEditorThemeChange,
  onSlideThemeChange,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((v) => !v)}
        className={`
          px-3 py-1.5 text-sm rounded-md transition-colors cursor-pointer
          ${
            isOpen
              ? "bg-gray-700 text-gray-200"
              : "bg-gray-800 text-gray-400 hover:bg-gray-700"
          }
        `}
        title="테마 변경"
      >
        🎨 테마
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50 p-4">
          {/* 에디터 테마 */}
          <div className="mb-4">
            <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wider">
              에디터 테마
            </p>
            <div className="flex gap-2">
              {Object.values(editorThemes).map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onEditorThemeChange(theme.id)}
                  className={`
                    flex-1 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer
                    ${
                      editorTheme.id === theme.id
                        ? "bg-blue-600/20 border border-blue-500/50 text-blue-300"
                        : "bg-gray-800 border border-transparent hover:border-gray-700 text-gray-400"
                    }
                  `}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          {/* 슬라이드 테마 */}
          <div>
            <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wider">
              슬라이드 테마
            </p>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(slideThemes).map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onSlideThemeChange(theme.id)}
                  className={`
                    px-3 py-2 rounded-lg text-sm text-left transition-all cursor-pointer
                    ${
                      slideTheme.id === theme.id
                        ? "bg-blue-600/20 border border-blue-500/50 text-blue-300"
                        : "bg-gray-800 border border-transparent hover:border-gray-700 text-gray-400"
                    }
                  `}
                >
                  <span className="block">{theme.name}</span>
                  {/* 색상 미리보기 */}
                  <div className="flex gap-1 mt-1">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: theme.gradientFrom }}
                    />
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: theme.gradientTo }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ThemeSelector;
