import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X } from "lucide-react";
import { cn } from "../../utils";
import { TextBlock } from "./TextBlock";
import { ImageBlock } from "./ImageBlock";
import { ButtonBlock } from "./ButtonBlock";

export function SortableBlock({ block, onUpdate, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleUpdate = (content) => onUpdate(block.id, content);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative flex h-48 flex-col rounded-xl border border-secondary-hover bg-white shadow-sm transition-shadow focus-within:border-primary focus-within:ring-1 focus-within:ring-primary hover:shadow-md",
        isDragging && "z-50 opacity-50 shadow-lg ring-2 ring-primary",
      )}
    >
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-secondary bg-secondary/50 px-2 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab p-1 text-zinc-400 hover:text-zinc-600 active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <button
          onClick={() => onRemove(block.id)}
          className="cursor-pointer p-1 text-zinc-400 hover:text-red-500"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-hidden p-2">
        {block.type === "text" && (
          <TextBlock content={block.content} onUpdate={handleUpdate} />
        )}
        {block.type === "image" && (
          <ImageBlock content={block.content} onUpdate={handleUpdate} />
        )}
        {block.type === "button" && (
          <ButtonBlock content={block.content} onUpdate={handleUpdate} />
        )}
      </div>
    </div>
  );
}
