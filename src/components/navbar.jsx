import React from "react";
import ThemeToggleSegment from "./themeToggle";
import BgColorPicker from "./BgColorPicker";

const NavigationBar = () => {
  const navbarCSS =
    "fixed top-0 left-0 w-full h-[75px] bg-[var(--card)] flex items-center justify-between border-b dark:border-b-gray-700 " +
    "px-6 shadow-lg z-1000 ";

  return (
    <div className={navbarCSS}>
      <div className="flex items-center">
        <span className="bg-indigo-500 rounded-lg p-2 text-xl font-extrabold">
          CT
        </span>
        <h3 className="ml-4 text-lg font-bold">Component Tester</h3>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggleSegment />
        <BgColorPicker />
      </div>
    </div>
  );
};

export default NavigationBar;
