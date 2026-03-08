import { useState, useEffect } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export function TextBlock({ content, onUpdate }) {
  const [text, setText] = useState(content.text);
  const debouncedText = useDebounce(text, 500);

  useEffect(() => {
    if (debouncedText !== content.text) {
      onUpdate({ text: debouncedText });
    }
  }, [debouncedText, content.text, onUpdate]);

  return (
    <div className="flex h-full flex-col">
      <textarea
        className="h-full w-full resize-none bg-transparent p-2 text-zinc-800 outline-none placeholder:text-zinc-400"
        placeholder="Type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}
