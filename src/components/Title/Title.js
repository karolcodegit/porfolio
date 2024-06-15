import React from "react";

const Title = ({ children }) => {
  return (
    <div className="w-40 relative">
      <h1 className="font-normal leading-none tracking-tight text-gray-900 text-4xl lg:text-4xl">
        {children}
      </h1>
      <div className="absolute lg:left-1 -bottom-3 h-0.5 w-16 bg-slate-400"></div>
    </div>
  );
};

export default Title;
