import { useEffect, useState } from "react";
import Demo from "../components/Demo.jsx";

const BP = [
  ["base", 0],
  ["sm", 640],
  ["md", 768],
  ["lg", 1024],
  ["xl", 1280],
  ["2xl", 1536],
  ["3xl", 1920],
];

export default function Breakpoints() {
  const [w, setW] = useState(window.innerWidth);

  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const active = [...BP].reverse().find(([, min]) => w >= min)[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-card bg-ink flex flex-wrap items-center gap-3 p-3 text-white">
        <span className="font-mono text-xl font-bold tabular-nums">{w}px</span>
        {BP.map(([name, min]) => (
          <span
            key={name}
            className={`rounded px-2 py-1 font-mono text-xs ${
              name === active
                ? "bg-signal"
                : w >= min
                  ? "bg-white/15"
                  : "bg-white/5 text-white/30"
            }`}
          >
            {name}
          </span>
        ))}
      </div>

      <Demo label="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-6">
        <div className="3xl:grid-cols-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="bg-brand-100 flex h-16 items-center justify-center rounded font-mono text-sm"
            >
              {n}
            </div>
          ))}
        </div>
      </Demo>

      <Demo label="any property takes a prefix — flex-col-reverse md:flex-row, md:order-*, max-md:hidden">
        <div className="md:gap-gutter flex flex-col-reverse gap-3 md:flex-row md:items-center">
          <div className="bg-brand-500 max-sm:bg-moss rounded p-3 font-mono text-xs text-white md:order-2 md:flex-1">
            md:order-2
          </div>
          <div className="bg-brand-100 rounded p-3 font-mono text-xs md:order-1 md:w-40">
            md:order-1
          </div>
          <p className="text-ink/40 font-mono text-xs max-md:hidden">
            max-md:hidden
          </p>
        </div>
      </Demo>

      <Demo label="@container — drag the corner; responds to its own width, not the viewport">
        <div className="@container w-[340px] max-w-full resize-x overflow-auto">
          <div className="rounded-card border-brand-200 border p-3">
            <div className="flex flex-col gap-3 @md:flex-row @md:items-center">
              <div className="from-brand-400 to-brand-700 size-12 shrink-0 rounded bg-linear-to-br" />
              <div className="min-w-0">
                <p className="font-semibold">Lorem ipsum dolor</p>
                <p className="text-ink/50 truncate font-mono text-xs">
                  consectetur adipiscing elit
                </p>
              </div>
              <button className="bg-brand-500 rounded px-3 py-1.5 text-xs font-semibold text-white @md:ml-auto">
                Sit amet
              </button>
              <button className="bg-brand-50 text-brand-700 rounded px-3 py-1.5 text-xs font-semibold @max-md:hidden">
                @max-md:hidden
              </button>
            </div>
          </div>
        </div>
      </Demo>
    </div>
  );
}
