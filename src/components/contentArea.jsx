import React from "react";
import LiquidLoader from "../components/blobLoader/blobLoader.jsx";

const ContentArea = () => {
  return (
    <>
      {<div className="w-auto h-full m-8 p-6 flex items-center justify-center"><LiquidLoader /></div> ??
      <div className="w-auto h-full m-8 p-6 flex items-center justify-center bg-gray-200/50 rounded-xl border-dashed border-2 border-gray">
        Select a component to render.
      </div>}
    </>
  );
};

export default ContentArea;
