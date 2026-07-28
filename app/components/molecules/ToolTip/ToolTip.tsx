import React from "react";

type ToolTipProps = {
  content: string;
  children: React.ReactNode;
};

const ToolTip = ({ content, children }: ToolTipProps) => {
  return (
    <div className="relative z-20 w-[300px] bg-slate-300 px-3 py-2">
      {children}
      <span className="text-[10px] text-neutral-800">{content}</span>
    </div>
  );
};

export default ToolTip;
