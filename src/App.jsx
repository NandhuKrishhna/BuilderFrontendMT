import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Toaster } from "react-hot-toast";
import { usePageBuilder } from "./hooks/usePageBuilder";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Canvas } from "./components/Canvas";

function App() {
  const {
    blocks,
    isLoaded,
    addBlock,
    updateBlock,
    removeBlock,
    handleDragEnd,
    savePage,
  } = usePageBuilder();

  const sensors = useSensors(useSensor(PointerSensor));

  if (!isLoaded) return null;

  return (
    <div className="flex min-h-screen flex-col font-sans text-zinc-900 bg-zinc-50">
      <Toaster position="bottom-right" />
      <Header onSave={savePage} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar onAddBlock={addBlock} />

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <Canvas
            blocks={blocks}
            onUpdateBlock={updateBlock}
            onRemoveBlock={removeBlock}
          />
        </DndContext>
      </div>
    </div>
  );
}

export default App;
