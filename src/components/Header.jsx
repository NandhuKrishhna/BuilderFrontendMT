import { Save, LayoutTemplate } from "lucide-react";

export function Header({ onSave }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-secondary-hover bg-white px-6 shadow-sm">
      <div className="flex items-center gap-2 text-zinc-800">
        <LayoutTemplate className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">Mini Builder</h1>
      </div>
      <button
        onClick={onSave}
        className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <Save className="h-4 w-4" />
        Save Page
      </button>
    </header>
  );
}
