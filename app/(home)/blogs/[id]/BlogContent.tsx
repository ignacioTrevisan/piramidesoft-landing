import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  markdown: string;
}

/**
 * Renderiza el contenido del blog como Markdown.
 *
 * Soporta:
 * - Headings (## = h2, ### = h3) con jerarquía SEO correcta
 * - Listas (* o 1.), tablas (GFM), checklists
 * - Negritas (**x**), itálica (*x*), código inline (`x`)
 * - Links [texto](url) con target blank externo
 * - Blockquotes (>) y bloques de código (```)
 *
 * Retrocompatible: si el campo contenido esta en texto plano (sin
 * markdown), ReactMarkdown lo renderiza como un parrafo plano.
 */
export const BlogContent = ({ markdown }: Props) => {
  return (
    <div className="blog-content max-w-none text-gray-800 dark:text-gray-200 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-4">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-4 border-b border-gray-200 dark:border-gray-800 pb-2">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-3">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-2">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-4">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700 dark:text-gray-300">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700 dark:text-gray-300">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-base md:text-lg leading-relaxed">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-gray-900 dark:text-gray-100">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-gray-800 dark:text-gray-200">{children}</em>
          ),
          a: ({ href, children }) => {
            const isExternal = href?.startsWith("http");
            return (
              <a
                href={href}
                className="text-[#2563EB] dark:text-blue-400 underline underline-offset-2 hover:text-[#1d4ed8] dark:hover:text-blue-300 transition-colors"
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {children}
              </a>
            );
          },
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#2563EB] dark:border-blue-500 pl-4 italic my-6 text-gray-700 dark:text-gray-300 bg-blue-50/40 dark:bg-blue-950/20 py-3 pr-4 rounded-r">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="bg-gray-100 dark:bg-gray-800 text-pink-700 dark:text-pink-400 px-1.5 py-0.5 rounded text-sm font-mono">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 rounded-lg overflow-x-auto my-4 text-sm">
              {children}
            </pre>
          ),
          hr: () => (
            <hr className="my-8 border-gray-200 dark:border-gray-800" />
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-6">
              <table className="min-w-full border-collapse border border-gray-200 dark:border-gray-800">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 px-4 py-2 text-left font-semibold text-gray-900 dark:text-gray-100">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-gray-200 dark:border-gray-800 px-4 py-2 text-gray-700 dark:text-gray-300">
              {children}
            </td>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
};
