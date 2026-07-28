import React from "react";

type BlogsDetailSectionProps = {
  title: string;
  text: string;
};

const BlogsDetailSection = ({ title, text }: BlogsDetailSectionProps) => {
  return (
    <div className="mt-5">
      <h2 className="mt-3 text-neutral-900">{title}</h2>
      <p className="xs:text-[12px] mt-3 text-[10px] text-slate-500">{text}</p>
    </div>
  );
};

export default BlogsDetailSection;
