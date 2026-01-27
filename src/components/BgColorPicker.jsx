import { useEffect, useRef, useState } from "react";
import useTheme from "../hooks/useTheme";
import { FiDroplet } from "react-icons/fi";
import { RiResetLeftLine } from "react-icons/ri";

const STORAGE_KEY = "ui_background_color";

export default function BgColorPicker() {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || "";
  });

  const inputRef = useRef(null);

  // Apply color in realtime
  useEffect(() => {
    const root = document.documentElement;

    if (color) {
      root.style.setProperty("--app-bg", color);
      localStorage.setItem(STORAGE_KEY, color);
    } else {
      // Reset to theme default
      root.style.removeProperty("--app-bg");
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [color]);

  // Open native color picker when button clicked
  const openPicker = () => {
    setOpen(true);
    // Programmatically click the hidden input
    requestAnimationFrame(() => inputRef.current?.click());
  };

  return (
    <div className="relative inline-flex items-center gap-2">
      <button
        type="button"
        onClick={openPicker}
        className="h-9 inline-flex items-center gap-2 rounded-xl border border-black/15 dark:border-white/15 bg-[var(--bg)] px-4 py-2 text-sm font-semibold transition shadow-md"
        title="Change background color"
      >
        <FiDroplet size={18} />
        Background
        <span
          className="ml-1 inline-block h-4 w-4 rounded-full border border-black/15 dark:border-white/15"
          style={{ backgroundColor: color || "transparent" }}
        />
      </button>

      {/* Hidden color input (native picker) */}
      <input
        ref={inputRef}
        type="color"
        value={color}
        onInput={(e) => setColor(e.target.value)}  // realtime while dragging
        onChange={(e) => setColor(e.target.value)} // fallback for some browsers
        className="sr-only !mt-8"
        aria-label="Background color picker"
      />

      {/* Optional: reset button */}
      <button
        type="button"
        onClick={() => setColor("")}
        className={`h-9 rounded-xl border border-black/15 dark:border-white/15 bg-[var(--bg)] px-3 py-2 text-sm font-semibold hover:bg-[var(--card)] transition shadow-md`}
        title="Reset background"
      >
        <RiResetLeftLine size={18}/>
      </button>
    </div>
  );
}
