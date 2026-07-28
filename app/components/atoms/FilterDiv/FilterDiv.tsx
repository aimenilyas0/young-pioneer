import React from "react";

type FilterDivProps = {
  selectedFilter: string;
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  text: string;
};

const FilterDiv = ({
  selectedFilter,
  setSelectedFilter,
  text,
}: FilterDivProps) => {
  return (
    <div
      className={`cursor-pointer rounded-md bg-plaster px-5 py-2 text-center text-sm font-medium ${
        selectedFilter === text ? "bg-red-500 text-white" : "text-neutral-900"
      }`}
      onClick={() => setSelectedFilter(text)}
    >
      {text}
    </div>
  );
};

export default FilterDiv;
