import { useState, useEffect, useCallback } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";

const STORAGE_KEY = "pageBuilderState";

export function usePageBuilder() {
  const [blocks, setBlocks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        setBlocks(JSON.parse(savedState));
      }
    } catch (error) {
      console.error("Failed to load state from local storage:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const savePage = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks));
      toast.success("Page saved successfully!");
    } catch (error) {
      console.error("Failed to save state:", error);
      toast.error("Failed to save page.");
    }
  }, [blocks]);

  const addBlock = useCallback((type) => {
    const newBlock = {
      id: uuidv4(),
      type,
      content: getDefaultContent(type),
    };
    setBlocks((prev) => [...prev, newBlock]);
  }, []);

  const updateBlock = useCallback((id, newContent) => {
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id
          ? { ...block, content: { ...block.content, ...newContent } }
          : block
      )
    );
  }, []);

  const removeBlock = useCallback((id) => {
    setBlocks((prev) => prev.map(block => block).filter((block) => block.id !== id));
  }, []);

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }, []);

  return {
    blocks,
    isLoaded,
    addBlock,
    updateBlock,
    removeBlock,
    handleDragEnd,
    savePage,
  };
}

function getDefaultContent(type) {
  switch (type) {
    case "text":
      return { text: "New Text Block" };
    case "image":
      return { url: null };
    case "button":
      return { label: "Click Me", color: "#3b82f6" };
    default:
      return {};
  }
}
