import React from "react";
import Image from "next/image";

import blogPersonVector from "../../../../public/images/BlogPersonVector.svg";
import blogCalendarVector from "../../../../public/images/BlogCalendarVector.svg";

type BlogAuthorAndDateProps = {
  date?: string;
  author: string;
};

const BlogAuthorAndDate = ({ date, author }: BlogAuthorAndDateProps) => {
  return (
    <div className="flex flex-wrap gap-x-3 text-sm text-white">
      <div className="flex flex-row items-center">
        <Image
          src={blogCalendarVector}
          alt="calendar"
          className="h-4 w-4"
          height={16}
          width={16}
        />
        <p className="ml-2">{date}</p>
      </div>
      <div className="flex flex-row items-center">
        <Image
          src={blogPersonVector}
          alt="person"
          className="h-4 w-4"
          height={16}
          width={16}
        />
        <p className="ml-2">{author}</p>
      </div>
    </div>
  );
};

export default BlogAuthorAndDate;
