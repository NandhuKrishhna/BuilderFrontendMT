import { useRef } from "react";
import { UploadCloud, Image as ImageIcon } from "lucide-react";

export function ImageBlock({ content, onUpdate }) {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    console.log({ file });
    if (file) {
      if (content.url) {
        URL.revokeObjectURL(content.url);
      }
      const url = URL.createObjectURL(file);
      onUpdate({ url });
    }
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-2">
      {content.url ? (
        <div className="relative h-full w-full group overflow-hidden rounded-md border border-zinc-200">
          <img
            src={content.url}
            alt="Uploaded block"
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm hover:bg-zinc-100"
            >
              Replace Image
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="flex h-full w-full cursor-pointer flex-col items-center justify-center space-y-2 rounded-md border-2 border-dashed border-zinc-300 bg-secondary transition-colors hover:border-primary/50 hover:bg-primary/10"
        >
          <UploadCloud className="h-6 w-6 text-primary/60" />
          <span className="text-xs font-medium text-zinc-600">
            Upload Image
          </span>
        </div>
      )}
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}
