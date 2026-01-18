import { BiSun, BiSolidSun } from "react-icons/bi";
import { AiFillMoon, AiOutlineMoon } from "react-icons/ai";
import useTheme from "../hooks/useTheme";

export default function ThemeToggleSegment() {
  const { theme, setLight, setDark } = useTheme();

  const baseBtn =
    "bg-[var(--bg)] flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition " +
    "border-none focus:outline-none";

  const wrap =
    "fixed top-4 right-4 w-auto inline-flex items-center gap-1 rounded-lg border border-[var(--border)] " +
    "p-1 shadow-md";

  const activeBtn = "bg-[var(--card)] shadow-sm text-[var(--text)] border border-[var(--border)]";
  const inactiveBtn = "text-[var(--text)]/80 hover:text-[var(--text)]";

  return (
    <div className={wrap}>
      <button
        type="button"
        onClick={setLight}
        className={`${baseBtn} ${theme === "light" ? activeBtn : inactiveBtn}`}
        aria-pressed={theme === "light"}
      >
        {theme === "light" ? <BiSolidSun size={18} /> : <BiSun size={18} />}
        <span>Light</span>
      </button>

      <button
        type="button"
        onClick={setDark}
        className={`${baseBtn} ${theme === "dark" ? activeBtn : inactiveBtn}`}
        aria-pressed={theme === "dark"}
      >
        {theme === "dark" ? <AiFillMoon size={18} /> : <AiOutlineMoon size={18} />}
        <span>Dark</span>
      </button>
    </div>
  );
}
