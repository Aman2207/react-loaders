import { BiSun, BiSolidSun } from "react-icons/bi";
import { AiFillMoon, AiOutlineMoon } from "react-icons/ai";
import useTheme from "../hooks/useTheme";

export default function ThemeToggleSegment() {
  const { theme, setLight, setDark } = useTheme();

  const baseBtn =
    "h-9 w-9 flex items-center justify-center rounded-xl border border-black/15 dark:border-white/15 bg-[var(--bg)] " +
    "text-sm font-medium transition focus:outline-none shadow-md";

  // const baseBtn =
  // "w-1/2 bg-[var(--bg)] flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition " +
  // "border-none focus:outline-none";

  // const wrap =
  //   "inline-flex items-center gap-1 rounded-lg border border-[var(--border)] " +
  //   "p-1 shadow-md";

  // const activeBtn = "bg-[var(--card)] shadow-sm text-[var(--text)] border border-[var(--border)]";
  // const inactiveBtn = "text-[var(--text)]/80 hover:text-[var(--text)]";

  return (
    <div className={baseBtn}>
      {/* Single Button Toggle */}
      <button
        type="button"
        onClick={theme === "dark" ? setLight : setDark}
        title={theme === "dark" ? "Dark" : "Light"}
      >
        {theme === "dark" ? <AiFillMoon size={18} /> : <BiSolidSun size={18} />}
      </button>

      {/* Double Button Toggle */}
      {/* <button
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
      </button> */}
    </div>
  );
}
