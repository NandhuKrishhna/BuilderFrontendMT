export function ButtonBlock({ content, onUpdate }) {
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex items-center gap-2 mb-2">
        <input
          type="text"
          value={content.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          className="flex-1 rounded border border-secondary-hover px-2 py-1 text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Button text"
        />
        <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded border border-secondary-hover shadow-sm focus-within:ring-2 focus-within:ring-primary">
          <input
            type="color"
            value={content.color}
            onChange={(e) => onUpdate({ color: e.target.value })}
            className="absolute -inset-2 h-12 w-12 cursor-pointer"
          />
        </div>
      </div>
      
      <div className="flex flex-1 items-center justify-center">
        <button
          className="rounded-md px-6 py-2 text-sm font-medium text-white shadow-sm transition-transform active:scale-95"
          style={{ backgroundColor: content.color }}
        >
          {content.label}
        </button>
      </div>
    </div>
  );
}
