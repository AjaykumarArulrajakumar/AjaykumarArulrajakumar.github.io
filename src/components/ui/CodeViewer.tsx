"use client";

import { useEffect, useState } from "react";

/** Tabbed viewer that loads the project's real SQL / Python / results files. */
export default function CodeViewer({ slug, files, repo }: { slug: string; files: readonly string[]; repo: string }) {
  const [cur, setCur] = useState(files[0]);
  const [text, setText] = useState<string>("Loading…");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    let live = true;
    setText("Loading…");
    fetch(`/code/${slug}/${cur}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((t) => live && setText(t.replace(/\n$/, "")))
      .catch(() => live && setText(`Could not load ${cur}. It is in the GitHub repository.`));
    return () => {
      live = false;
    };
  }, [slug, cur]);
  return (
    <div className="code overflow-hidden rounded-[22px] bg-navy text-[#e8e6e1]">
      <div role="tablist" aria-label="Files" className="flex flex-wrap items-center gap-1 border-b border-white/10 p-2">
        {files.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={cur === f}
            onClick={() => setCur(f)}
            className={`rounded-full px-3 py-1.5 font-mono text-[12px] ${cur === f ? "bg-gold text-navy" : "text-cream/85 hover:bg-white/5"}`}
          >
            {f}
          </button>
        ))}
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(text).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="ml-auto rounded-full px-3 py-1.5 font-mono text-[12px] text-cream/85 ring-1 ring-white/15"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        <a href={repo} target="_blank" rel="noreferrer" className="rounded-full px-3 py-1.5 font-mono text-[12px] text-gold">
          GitHub
        </a>
      </div>
      <pre role="tabpanel" className="max-h-[540px] overflow-auto py-4 font-mono text-[13px] leading-relaxed">
        {text.split("\n").map((l, k) => (
          <span key={k}>{l || " "}</span>
        ))}
      </pre>
    </div>
  );
}
