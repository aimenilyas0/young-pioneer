import React from "react";
import Image from "next/image";

import filterSelectTag from "../../../../public/images/FilterSelectVector.svg";
import filterSelectedTag from "../../../../public/images/FilterSelectedVector.svg";

type FilterSectionProps = {
  selectedMonth: string;
  setSelectedMonth: React.Dispatch<React.SetStateAction<string>>;
  tourTypes: {
    id: number;
    title: string;
    selected: boolean;
  }[];
  selectedYear: string;
  setSelectedYear: React.Dispatch<React.SetStateAction<string>>;
  selectedTour: string;
  setSelectedTour: React.Dispatch<React.SetStateAction<string>>;
};

const months = [
  { id: 1, name: "jan", details: "January" },
  { id: 2, name: "feb", details: "February" },
  { id: 3, name: "mar", details: "March" },
  { id: 4, name: "apr", details: "April" },
  { id: 5, name: "may", details: "May" },
  { id: 6, name: "jun", details: "June" },
  { id: 7, name: "jul", details: "July" },
  { id: 8, name: "aug", details: "August" },
  { id: 9, name: "sep", details: "September" },
  { id: 10, name: "oct", details: "October" },
  { id: 11, name: "nov", details: "November" },
  { id: 12, name: "dec", details: "December" },
];

const FilterSection = ({
  selectedMonth,
  setSelectedMonth,
  tourTypes,
  selectedYear,
  setSelectedYear,
  selectedTour,
  setSelectedTour,
}: FilterSectionProps) => {
  return (
    <div>
      <div className="px-3 py-3">
        <h3 className="uppercase text-neutral-900">Year</h3>
        <div className="flex w-24 flex-row px-3 text-[14px]">
          <Image
            className="cursor-pointer"
            src={selectedYear === "2024" ? filterSelectedTag : filterSelectTag}
            alt="selected.png"
            onClick={() => setSelectedYear("2024")}
            height={10}
            width={10}
          />
          <p className="ml-2 text-neutral-500">2024</p>
        </div>
        <div className="flex w-24 flex-row px-3 text-[14px]">
          <Image
            className="cursor-pointer"
            src={selectedYear === "2025" ? filterSelectedTag : filterSelectTag}
            alt="selected.png"
            onClick={() => setSelectedYear("2025")}
            height={10}
            width={10}
          />
          <p className="ml-2 text-neutral-500">2025</p>
        </div>
      </div>
      <div className="px-3 py-3">
        <h3 className="uppercase text-neutral-900">type</h3>
        {tourTypes?.map((tour, index) => (
          <div className="flex flex-row px-3 text-[14px]" key={tour.id}>
            <Image
              className="cursor-pointer"
              src={
                tour.title === selectedTour
                  ? filterSelectedTag
                  : filterSelectTag
              }
              alt="selected.png"
              onClick={() => setSelectedTour(tour.title)}
              height={10}
              width={10}
            />
            <p className="ml-2 text-neutral-500">{tour.title}</p>
          </div>
        ))}
      </div>
      <div className="px-3 py-3">
        <h3 className="uppercase text-neutral-900">month</h3>
        <div className="flex flex-row flex-wrap justify-start">
          {months?.map((data) => (
            <div
              key={data.id}
              className={
                selectedMonth === data.details
                  ? "ml-1 mt-1 cursor-pointer rounded-[15px] bg-rose-500 px-2 text-[10px] uppercase text-white lg:text-[15px]"
                  : "ml-1 mt-1 cursor-pointer rounded-[15px] bg-[#efdcc4] px-2 text-[10px] uppercase text-neutral-500 lg:text-[15px]"
              }
              onClick={() => setSelectedMonth(data.details)}
            >
              {data.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
