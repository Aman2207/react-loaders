import "./App.css";
import Header from "./components/header.jsx";
import ContentArea from "./components/contentArea.jsx";

function App() {
  return (
    <>
      <Header />
      <div className="fixed w-full h-full top-[74px] flex z-100">
        <div className="w-1/4 h-full border-r dark:border-r-gray-700 shadow-md">
          Sidebar
        </div>
        <div className="w-3/4 h-full">
          <ContentArea />
        </div>
      </div>
    </>
  );
}

export default App;
