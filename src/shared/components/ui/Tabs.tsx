export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto p-1">
      {tabs.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${value === id ? "bg-ink text-page" : "bg-ink/10 hover:bg-ink/20"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
