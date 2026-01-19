import "./App.css";
import ThemeToggleSegment from "./components/themeToggle.jsx";
import BgColorPicker from "./components/BgColorPicker.jsx";

function App() {
  return (
    <>
      <div className="fixed top-4 right-4 w-auto flex flex-col gap-3">
        <ThemeToggleSegment />
        <BgColorPicker />
      </div>
    </>
  );
}

export default App;
