import { CopyButton } from "./copy-button";

/** A code panel with a file name and a copy button. */
export function CodeBlock({ code, title, maxHeight = true }: { code: string; title?: string; maxHeight?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-[#16151f] text-[#e8e6f3] shadow-[0_18px_40px_-24px_rgba(10,10,30,.6)]" dir="ltr">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 py-1.5 pe-1.5 ps-4">
        <span className="truncate font-mono text-[12px] text-white/60">{title}</span>
        <CopyButton text={code} className="text-white/60 hover:bg-white/10 hover:text-white" />
      </div>
      <pre className={`thin-scroll overflow-auto p-4 text-[12.5px] leading-relaxed ${maxHeight ? "max-h-[520px]" : ""}`}>
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
