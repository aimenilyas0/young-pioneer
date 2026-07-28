import React from "react";
import Image from "next/image";

import calendarPlus from "../../../../public/images/CalendarPlus.svg";

type LandingPageCalendarProps = {
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
};

const HomeCalendar = ({ date, setDate }: LandingPageCalendarProps) => {
  return (
    <div className="relative mt-3 flex flex-row text-neutral-400 lg:ml-2 lg:mt-0">
      <Image
        src={calendarPlus}
        alt="Calendar Plus.png"
        className="absolute left-2 top-3"
        width={10}
        height={10}
      />
      <input
        type="text"
        placeholder="Anytime"
        onFocus={(e) => (e.target.type = "date")}
        onBlur={(e) => (e.target.type = "text")}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full max-w-[300px] rounded-[5px] bg-zinc-100 px-8 py-2 text-neutral-400 xs:max-w-[400px]"
      />
      <button className="ml-2 flex h-[38px] w-[85px] items-center justify-center gap-2.5 rounded-[50px] bg-rose-500 px-[39px] py-[18px] text-center font-['Poppins'] text-base font-semibold leading-[25px] text-red-200">
        Search
      </button>
    </div>
  );
};

export default HomeCalendar;
