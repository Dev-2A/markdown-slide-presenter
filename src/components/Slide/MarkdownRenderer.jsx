import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";

function MarkdownRenderer({ content, theme }) {
  const gradientStyle = theme
    ? {
        background: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }
    : undefined;

  const codeBlockBg = theme?.codeBlockBg || "#0d1117";
  const textClass = theme?.textClass || "text-gray-300";
  const h2Class = theme?.h2Class || "text-white";
  const h3Class = theme?.h2Class || "text-gray-100";
  const isLight = theme?.id === "minimal";

  return (
    <div className="slide-content prose prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-4xl font-bold mb-6" style={gradientStyle}>
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className={`text-3xl font-bold mb-5 ${h2Class}`}>{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className={`text-2xl font-semibold mb-4 ${h3Class}`}>
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className={`text-xl font-semibold mb-3 ${textClass}`}>
              {children}
            </h4>
          ),

          p: ({ children }) => (
            <p className={`text-lg leading-relaxed mb-4 ${textClass}`}>
              {children}
            </p>
          ),

          ul: ({ children }) => (
            <ul
              className={`list-disc list-inside space-y-2 mb-4 text-lg ${textClass}`}
            >
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol
              className={`list-decimal list-inside space-y-2 mb-4 text-lg ${textClass}`}
            >
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,

          code: ({ inline, className, children, ...props }) => {
            if (inline) {
              return (
                <code
                  className={`px-1.5 py-0.5 rounded text-base font-mono ${
                    isLight
                      ? "bg-gray-200 text-blue-700"
                      : "bg-gray-800 text-blue-300"
                  }`}
                  {...props}
                >
                  {children}
                </code>
              );
            }
            const lang =
              className?.replace(/hljs\s*/, "").replace("language-", "") || "";
            return (
              <code
                className={`${className || ""} text-sm leading-relaxed`}
                data-language={lang}
                {...props}
              >
                {children}
              </code>
            );
          },

          pre: ({ children }) => (
            <pre
              className="border rounded-lg p-5 mb-4 overflow-x-auto"
              style={{
                backgroundColor: codeBlockBg,
                borderColor: isLight ? "#e5e7eb" : "#1f2937",
              }}
            >
              {children}
            </pre>
          ),

          table: ({ children }) => (
            <div
              className={`overflow-x-auto mb-4 rounded-lg border ${isLight ? "border-gray-300" : "border-gray-700"}`}
            >
              <table className="w-full border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className={isLight ? "bg-gray-100" : "bg-gray-800/80"}>
              {children}
            </thead>
          ),
          th: ({ children, style }) => (
            <th
              className={`border-b px-4 py-2.5 text-sm font-semibold ${
                isLight
                  ? "border-gray-300 text-gray-700"
                  : "border-gray-700 text-gray-200"
              }`}
              style={style}
            >
              {children}
            </th>
          ),
          td: ({ children, style }) => (
            <td
              className={`border-b px-4 py-2 text-sm ${
                isLight
                  ? "border-gray-200 text-gray-600"
                  : "border-gray-800 text-gray-300"
              }`}
              style={style}
            >
              {children}
            </td>
          ),

          blockquote: ({ children }) => (
            <blockquote
              className={`border-l-4 pl-4 py-2 mb-4 rounded-r-lg italic ${
                isLight
                  ? "border-blue-400 bg-blue-50 text-gray-500"
                  : "border-blue-500 bg-blue-500/5 text-gray-400"
              }`}
            >
              {children}
            </blockquote>
          ),

          hr: () => <hr className="my-6" />,

          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
            >
              {children}
            </a>
          ),

          img: ({ src, alt }) => (
            <figure className="my-4">
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-100 h-auto rounded-lg mx-auto shadow-lg"
              />
              {alt && alt !== "" && (
                <figcaption
                  className={`text-center text-sm mt-2 ${isLight ? "text-gray-400" : "text-gray-500"}`}
                >
                  {alt}
                </figcaption>
              )}
            </figure>
          ),

          strong: ({ children }) => (
            <strong
              className={`font-bold ${isLight ? "text-gray-900" : "text-white"}`}
            >
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em
              className={`italic ${isLight ? "text-gray-700" : "text-gray-200"}`}
            >
              {children}
            </em>
          ),
          del: ({ children }) => (
            <del className="text-gray-500 line-through">{children}</del>
          ),

          input: ({ checked, ...props }) => (
            <input
              type="checkbox"
              checked={checked}
              readOnly
              className="mr-2 accent-blue-500"
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownRenderer;
