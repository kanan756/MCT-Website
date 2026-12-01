import React from "react";
import Link from "next/link";

interface BlogArticleContentProps {
  content: string;
  summary?: string;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 text-[#0b1b3d] text-[0.9em] font-mono rounded-none"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-600">
          {part.slice(1, -1)}
        </em>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawHref] = linkMatch;
      const safeHref = rawHref.trim().toLowerCase().startsWith("javascript:") ? "#" : rawHref.trim();
      const isInternal = safeHref.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={safeHref}
            className="text-[#3482b9] hover:text-[#1f6595] font-bold underline underline-offset-2 transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#3482b9] hover:text-[#1f6595] font-bold underline underline-offset-2 transition-colors"
        >
          {label}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function sanitizeBasicHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "#");
}

export default function BlogArticleContent({ content, summary }: BlogArticleContentProps) {
  const source = (content || summary || "").trim();

  if (!source) {
    return (
      <p className="text-slate-600 text-[15px] sm:text-[16px] leading-[1.85]">
        Full technical article details are being finalized. Contact MCT IT Solutions for an architecture walkthrough.
      </p>
    );
  }

  // Support HTML content if authored in rich-text format
  if (/<(p|h[1-6]|ul|ol|div|section|blockquote|br)\b/i.test(source)) {
    const cleanHtml = sanitizeBasicHtml(source);
    return (
      <div
        className="text-slate-700 text-[15px] sm:text-[16px] leading-[1.85] space-y-5 [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-black [&_h2]:text-slate-900 [&_h2]:uppercase [&_h2]:pt-4 [&_h3]:text-xl [&_h3]:sm:text-2xl [&_h3]:font-black [&_h3]:text-slate-900 [&_h3]:uppercase [&_h3]:border-l-4 [&_h3]:border-[#3482b9] [&_h3]:pl-4 [&_h3]:pt-1 [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-slate-900 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_a]:text-[#3482b9] [&_a]:font-bold [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#3482b9] [&_blockquote]:bg-slate-50 [&_blockquote]:p-5"
        dangerouslySetInnerHTML={{ __html: cleanHtml }}
      />
    );
  }

  const lines = source.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Headings (##, ###, ####)
    if (line.startsWith("#### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="text-base sm:text-lg font-extrabold text-[#0b1b3d] uppercase tracking-wide pt-3 font-['Montserrat',sans-serif]"
        >
          {renderInlineMarkdown(line.slice(5).trim())}
        </h4>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ") || line.startsWith("## ")) {
      const headingText = line.replace(/^#{2,3}\s+/, "").trim();
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="text-xl sm:text-2xl font-black text-[#0b1b3d] uppercase tracking-tight pt-5 pb-1 border-l-4 border-[#3482b9] pl-4 font-['Montserrat',sans-serif]"
        >
          {renderInlineMarkdown(headingText)}
        </h3>
      );
      i++;
      continue;
    }

    // Unordered list (* or -)
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push(
        <div
          key={`ul-${i}`}
          className="border-l-4 sm:border border-[#3482b9]/40 border-l-[#3482b9] bg-white p-6 sm:p-7 my-4 rounded-none shadow-xs"
        >
          <ul className="space-y-3 text-slate-700">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#3482b9] rounded-none mt-2.5 shrink-0" />
                <span className="leading-relaxed">{renderInlineMarkdown(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      );
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <div
          key={`ol-${i}`}
          className="border-l-4 sm:border border-slate-200 border-l-[#0b1b3d] bg-[#f8fafc] p-6 sm:p-7 my-4 rounded-none shadow-xs"
        >
          <ol className="space-y-3.5 text-slate-700">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-[#0b1b3d] text-white text-xs font-black rounded-none shrink-0 mt-0.5 font-['Montserrat',sans-serif]">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{renderInlineMarkdown(item)}</span>
              </li>
            ))}
          </ol>
        </div>
      );
      continue;
    }

    // Blockquote / Callout (> or 🚀)
    if (line.startsWith("> ") || line.startsWith("🚀")) {
      const calloutText = line.replace(/^>\s+/, "");
      blocks.push(
        <div
          key={`quote-${i}`}
          className="p-5 sm:p-6 bg-[#0b1b3d] text-white border-l-4 border-[#f0624a] rounded-none shadow-md my-6"
        >
          <p className="text-sm sm:text-base leading-relaxed text-slate-100 [&_strong]:text-sky-300">
            {renderInlineMarkdown(calloutText)}
          </p>
        </div>
      );
      i++;
      continue;
    }

    // Standard paragraph (collect consecutive lines until blank line or block syntax)
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{2,4}\s+|[-*•]\s+|\d+\.\s+|>\s+|🚀)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    blocks.push(
      <p key={`p-${i}`} className="text-slate-700 text-[15px] sm:text-[16px] leading-[1.85]">
        {renderInlineMarkdown(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="space-y-5 font-['Source_Sans_3',sans-serif]">{blocks}</div>;
}
