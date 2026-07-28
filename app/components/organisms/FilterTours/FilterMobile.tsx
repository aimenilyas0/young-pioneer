import React from "react";
import Image from "next/image";

import cross from "../../../../public/images/X.svg";
import FilterSection from "./FilterSection";

type FilterSectionProps = {
  filter: boolean;
  setFilter: React.Dispatch<React.SetStateAction<boolean>>;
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

const FilterMobile = ({
  filter,
  setFilter,
  selectedMonth,
  setSelectedMonth,
  tourTypes,
  selectedYear,
  setSelectedYear,
  selectedTour,
  setSelectedTour,
}: FilterSectionProps) => {
  return (
    <div className="grid grid-flow-col justify-center">
      <div className="relative">
        <div className="absolute -left-32 z-10 w-64 rounded-[10px] bg-white bg-opacity-100 px-5 py-2">
          <div className="flex flex-row justify-between">
            <h3 className="text-xl text-neutral-900">Filter</h3>
            <div>
              <Image
                onClick={() => setFilter(!filter)}
                src={cross}
                alt="Cross.png"
                className="h-5 w-5"
                height={20}
                width={20}
              />
            </div>
          </div>
          <FilterSection
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            tourTypes={tourTypes}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            selectedTour={selectedTour}
            setSelectedTour={setSelectedTour}
          />
          <button className="ml-40 rounded-[20px] bg-rose-500 px-3 py-1 text-[10px] text-white">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterMobile;
