import { Type, Image as ImageIcon, MousePointer } from "lucide-react";

export function Sidebar({ onAddBlock }) {
  const blocks = [
    { type: "text", label: "Add Text", icon: Type },
    { type: "image", label: "Add Image", icon: ImageIcon },
    { type: "button", label: "Add Button", icon: MousePointer },
  ];

  return (
    <aside className="flex w-64 flex-col border-r border-secondary-hover bg-secondary p-4">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Components
      </h2>
      <div className="flex flex-col gap-2">
        {blocks.map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            onClick={() => onAddBlock(type)}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-secondary-hover bg-white p-3 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <div className="flex items-center justify-center rounded-md bg-secondary p-1.5 text-zinc-500 transition-colors group-hover:bg-primary/20 group-hover:text-primary">
              <Icon className="h-4 w-4" />
            </div>
            {label}
          </button>
        ))}
      </div>
    </aside>
  );
}
