import React from "react";
import { DotLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <DotLoader color="#22c55e" size={60} />
    </div>
  );
};

export default Loading;
