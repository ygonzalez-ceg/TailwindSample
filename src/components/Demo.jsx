export default function Demo({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <code className="font-mono text-xs text-moss">{label}</code>
      <div className="rounded-card border border-dashed border-brand-200 p-4">
        {children}
      </div>
    </div>
  );
}
