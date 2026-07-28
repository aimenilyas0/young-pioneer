import React from "react";

import FilterDiv from "../../atoms/FilterDiv/FilterDiv";

type FilterBlogsDivProps = {
  selectedFilter: string;
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  categories: {
    category_id: number;
    category_name: string;
    category_slug: string;
  }[];
};

const FilterBlogsDiv = ({
  selectedFilter,
  setSelectedFilter,
  categories,
}: FilterBlogsDivProps) => {
  return (
    // <div className="py-6 flex w-full max-w-[340px] flex-row flex-wrap justify-between lg:max-w-[530px]">
    <div className="py-6 flex w-auto overflow-x-auto flex-row flex-wrap gap-4">
      {categories?.map((data) => (
        <FilterDiv
          text={data.category_name}
          key={data.category_id}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />
      ))}
    </div>
  );
};

export default FilterBlogsDiv;
