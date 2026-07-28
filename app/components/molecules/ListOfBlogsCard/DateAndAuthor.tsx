import React from "react";
import Image from "next/image";

import calendar from "../../../../public/images/CalendarVector.svg";
import personVector from "../../../../public/images/lgBlogPersonVector.svg";

type DateAndAuthorProps = {
  date: string;
  author: string;
  textSize?: string;
};

const DateAndAuthor = ({ date, author, textSize }: DateAndAuthorProps) => {
  return (
    <div className="flex flex-col items-start gap-3 font-medium text-charcoal lg:flex-row">
      <div className="flex flex-row items-center gap-3">
        <Image src={calendar} alt="calendar" className="h-3.5 w-3.5" height={14} width={14} />
        <p className={textSize ? `${textSize}` : "text-base"}>{date}</p>
      </div>
      <div className="flex flex-row items-center gap-5">
        <Image src={personVector} alt="Calendar" className="h-3.5 w-3.5" height={14} width={14} />
        <p className={textSize ? `${textSize}` : "text-base"}>{author}</p>
      </div>
    </div>
  );
};

export default DateAndAuthor;
