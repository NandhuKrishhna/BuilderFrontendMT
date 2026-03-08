import { useMemo } from "react";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { SortableBlock } from "./blocks/SortableBlock";

export function Canvas({ blocks, onUpdateBlock, onRemoveBlock }) {
  const blockIds = useMemo(() => blocks.map((block) => block.id), [blocks]);

  return (
    <main className="flex-1 overflow-y-auto bg-zinc-100 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="min-h-[500px] rounded-2xl border-2 border-dashed border-zinc-300 bg-white p-6 shadow-sm transition-colors">
          {blocks.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center text-zinc-400">
              <p className="text-lg font-medium">Your canvas is empty</p>
              <p className="text-sm">Click the buttons on the left to add blocks.</p>
            </div>
          ) : (
            <SortableContext items={blockIds} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-4 gap-4">
                {blocks.map((block) => (
                  <SortableBlock
                    key={block.id}
                    block={block}
                    onUpdate={onUpdateBlock}
                    onRemove={onRemoveBlock}
                  />
                ))}
              </div>
            </SortableContext>
          )}
        </div>
      </div>
    </main>
  );
}
