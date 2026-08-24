import { useState } from "react";
import Demo from "../components/Demo.jsx";

// literal strings — Tailwind scans source as text, so `bg-brand-${n}` won't work
const SCALE = [
  "bg-brand-50",
  "bg-brand-100",
  "bg-brand-200",
  "bg-brand-300",
  "bg-brand-400",
  "bg-brand-500",
  "bg-brand-600",
  "bg-brand-700",
  "bg-brand-800",
  "bg-brand-900"
];

export default function Theme() {
  const [hex, setHex] = useState("#3563e9");

  const swap = (v) => {
    setHex(v);
    document.documentElement.style.setProperty("--color-brand-500", v);
  };

  return (
    <div className="flex flex-col gap-6">
      <Demo label="--color-brand-50 … 900">
        <div className="flex gap-1.5">
          {SCALE.map((c) => (
            <div key={c} className={`h-12 flex-1 rounded ${c}`} />
          ))}
        </div>
      </Demo>

      <Demo label="one token, every utility family">
        <div className="flex flex-wrap items-center gap-4">
          <div className="size-12 rounded bg-brand-500" />
          <span className="text-2xl font-bold text-brand-500">Aa</span>
          <div className="size-12 rounded border-4 border-brand-500" />
          <div className="size-12 rounded ring-4 ring-brand-500 ring-offset-2" />
          <div className="size-12 rounded bg-linear-to-br from-brand-500 to-signal" />
          <div className="size-12 rounded bg-brand-500 shadow-lg shadow-brand-500/50" />
          <div className="size-12 rounded bg-brand-500/25" />
          <span className="text-lg underline decoration-brand-500 decoration-4">
            Aa
          </span>
          <input
            defaultValue="Lorem"
            className="w-24 rounded border border-brand-200 px-2 py-1 text-sm caret-brand-600"
          />
          <input
            type="checkbox"
            defaultChecked
            className="size-5 accent-brand-600"
          />
          <svg viewBox="0 0 24 24" className="size-12 fill-brand-500">
            <path d="M12 2 3 20h18L12 2Z" />
          </svg>
        </div>
      </Demo>

      <Demo label="tokens are CSS variables — override at runtime, no rebuild">
        <div className="flex flex-wrap items-center gap-4">
          <input
            type="color"
            value={hex}
            onChange={(e) => swap(e.target.value)}
            className="size-10 rounded border border-brand-200"
          />
          <code className="font-mono text-xs">--color-brand-500: {hex}</code>
          <button className="rounded bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 ease-snap hover:-translate-y-0.5">
            Lorem ipsum
          </button>
          <span className="font-bold text-brand-500">Dolor sit amet</span>
          <div className="size-10 rounded border-4 border-brand-500" />
        </div>
      </Demo>

      <Demo label="non-color tokens: --spacing-gutter, --radius-card, --font-mono">
        <div className="flex gap-gutter">
          <div className="rounded-card bg-brand-100 p-gutter font-mono text-xs">
            p-gutter
          </div>
          <div className="rounded-card bg-brand-100 p-gutter font-mono text-xs">
            gap-gutter
          </div>
        </div>
      </Demo>
    </div>
  );
}
