import { useState } from "react";
import Demo from "../components/Demo.jsx";

export default function Arbitrary() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <Demo label="values: w-[347px]  bg-[#bada55]  bg-[oklch(…)]  w-[calc(…)]  bg-(--color-signal)">
        <div className="flex flex-wrap items-end gap-4">
          <div className="bg-brand-500 h-10 w-[347px] max-w-full rounded" />
          <div className="size-10 rounded bg-[#bada55]" />
          <div className="size-10 rounded bg-[oklch(0.7_0.18_25)]" />
          <div className="bg-moss h-10 w-[calc(100%-2rem)] min-w-24 rounded" />
          <div className="h-10 w-24 rounded bg-(--color-signal)" />
        </div>
      </Demo>

      <Demo label="grid-cols-[200px_1fr_auto]  ·  grid-fill-[140px] (our @utility)">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-[200px_1fr_auto] gap-3 font-mono text-xs">
            <span className="bg-brand-200 rounded p-2">200px</span>
            <span className="bg-brand-100 rounded p-2">1fr</span>
            <span className="bg-brand-500 rounded p-2 text-white">auto</span>
          </div>
          <div className="grid-fill-[140px] grid gap-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="bg-brand-100 h-12 rounded" />
            ))}
          </div>
        </div>
      </Demo>

      <Demo label="arbitrary property: [clip-path:polygon(…)]">
        <div className="from-brand-600 to-moss h-20 rounded bg-linear-to-r [clip-path:polygon(0_0,100%_0,100%_70%,0_100%)]" />
      </Demo>

      <Demo label="arbitrary variants: data-[state=…]  has-[:checked]:  [&>svg]:  group-hover:">
        <div className="flex flex-col gap-3">
          <div
            data-state={open ? "open" : "closed"}
            className="border-brand-200 data-[state=open]:border-brand-500 data-[state=open]:bg-brand-50 rounded border p-3"
          >
            <button
              onClick={() => setOpen((v) => !v)}
              className="font-mono text-sm"
            >
              data-[state={open ? "open" : "closed"}]
            </button>
          </div>

          <label className="border-brand-200 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 flex cursor-pointer items-center gap-3 rounded border p-3">
            <input type="checkbox" className="accent-brand-600 size-4" />
            <span className="font-mono text-sm">has-[:checked]:</span>
          </label>

          <div className="border-brand-200 [&>svg]:fill-signal flex items-center gap-3 rounded border p-3 [&>svg]:size-6">
            <svg viewBox="0 0 24 24">
              <path d="M12 2 3 20h18L12 2Z" />
            </svg>
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
            </svg>
            <span className="font-mono text-sm">[&gt;svg]:fill-signal</span>
          </div>

          <div className="group border-brand-200 hover:bg-ink flex items-center justify-between rounded border p-3 transition-colors">
            <span className="font-mono text-sm group-hover:text-white">
              group-hover:
            </span>
            <span className="ease-snap transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-white">
              →
            </span>
          </div>
        </div>
      </Demo>
    </div>
  );
}
