import { useState } from "react";
import Arbitrary from "./sections/Arbitrary.jsx";
import Breakpoints from "./sections/Breakpoints.jsx";
import Demo from "./sections/Demo.jsx";
import Nesting from "./sections/Nesting.jsx";
import Theme from "./sections/Theme.jsx";

const SECTIONS = [
  ["theme", "Theme tokens", Theme],
  ["breakpoints", "Breakpoints", Breakpoints],
  ["arbitrary", "Arbitrary values", Arbitrary],
  ["nesting", "Nesting", Nesting],
  ["demo", "Demo", Demo]
];

export default function App() {
  const [active, setActive] = useState("theme");
  const [id, label, Component] = SECTIONS.find(([id]) => id === active);

  return (
    <div className="mx-auto max-w-5xl p-6">
      <nav className="sticky top-0 z-10 -mx-6 mb-10 flex gap-5 border-b border-brand-200 bg-paper/90 px-6 py-3 backdrop-blur">
        {SECTIONS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="font-mono text-sm text-ink/60 hover:text-brand-600"
            onClick={() => setActive(id)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-16">
        <section key={id} id={id} className="scroll-mt-20">
          <h2 className="mb-5 border-b border-brand-200 pb-2 font-mono text-sm font-semibold uppercase tracking-widest text-moss">
            {label}
          </h2>
          <Component />
        </section>
      </div>
    </div>
  );
}
