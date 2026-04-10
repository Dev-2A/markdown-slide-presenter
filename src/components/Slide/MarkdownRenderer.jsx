import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";

function MarkdownRenderer({ content }) {
  return (
    <div className="slide-content prose prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-4xl font-bold mb-6 text-white">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-3xl font-bold mb-5 text-white">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-2xl font-semibold mb-4 text-gray-100">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              {children}
            </h4>
          ),

          p: ({ children }) => (
            <p className="text-lg leading-relaxed mb-4 text-gray-300">
              {children}
            </p>
          ),

          ul: ({ children }) => (
            <ul className="list-disc list-inside space-y-2 mb-4 text-gray-300 text-lg">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-300 text-lg">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,

          code: ({ inline, className, children, ...props }) => {
            // inline 코드
            if (inline) {
              return (
                <code
                  className="bg-gray-800 text-blue-300 px-1.5 py-0.5 rounded text-base font-mono"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            // 코드 블록 — rehype-highlight가 className에 language-xxx를 넣어줌
            return (
              <code
                className={`${className || ""} text-sm leading-relaxed`}
                {...props}
              >
                {children}
              </code>
            );
          },

          pre: ({ children }) => (
            <pre className="bg-[#0d1117] border border-gray-800 rounded-lg p-5 mb-4 overflow-x-auto">
              {children}
            </pre>
          ),

          table: ({ children }) => (
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-gray-800">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="border border-gray-700 px-4 py-2 text-left text-sm font-semibold text-gray-200">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-gray-700 px-4 py-2 text-sm text-gray-300">
              {children}
            </td>
          ),

          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-blue-500 pl-4 py-1 mb-4 text-gray-400 italic">
              {children}
            </blockquote>
          ),

          hr: () => <hr className="border-gray-700 my-6" />,

          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              {children}
            </a>
          ),

          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt}
              className="max-w-full h-auto rounded-lg mx-auto my-4"
            />
          ),

          strong: ({ children }) => (
            <strong className="font-bold text-white">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-gray-200">{children}</em>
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
