import Demo from "../components/Demo.jsx";

export default function Nesting() {
  return (
    <div className="flex flex-col gap-6">
      <Demo label=".note — nested & h4 / & a / &:hover h4 / nested @media">
        <div className="note max-w-prose">
          <h4>Lorem ipsum dolor sit</h4>
          <p>
            Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et <a href="#nesting">dolore magna</a> aliqua.
          </p>
        </div>
      </Demo>

      <Demo label=".widget — nesting + @apply + a nested @container query (drag the corner)">
        <div className="@container w-[320px] max-w-full resize-x overflow-auto">
          <div className="widget">
            <div className="widget-title">Lorem ipsum</div>
            <div>
              Ut enim ad <code>minim veniam</code> quis nostrud exercitation
              ullamco laboris.
            </div>
          </div>
        </div>
      </Demo>

      <Demo label="@utility card-surface — composes with any variant">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="card-surface p-3 font-mono text-xs">card-surface</div>
          <div className="p-3 font-mono text-xs hover:card-surface">hover:card-surface</div>
          <div className="p-3 font-mono text-xs md:card-surface">md:card-surface</div>
        </div>
      </Demo>

      <Demo label="@custom-variant sidebar-open — invent your own prefix">
        <div data-sidebar="open" className="flex items-center gap-3">
          <div className="h-12 w-12 rounded bg-brand-200 transition-all duration-300 ease-snap sidebar-open:w-40 sidebar-open:bg-brand-500" />
          <code className="font-mono text-xs">sidebar-open:w-40</code>
        </div>
      </Demo>
    </div>
  );
}
