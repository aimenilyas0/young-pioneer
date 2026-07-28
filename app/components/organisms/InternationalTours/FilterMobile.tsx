import React from "react";
import Image from "next/image";

import cross from "../../../../public/images/X.svg";
import FilterSection from "./FilterSection";
import { Button } from "../..";

type FilterSectionProps = {
  filter: boolean;
  setFilter: React.Dispatch<React.SetStateAction<boolean>>;
  selectedMonth: string;
  setSelectedMonth: React.Dispatch<React.SetStateAction<string>>;
  regions: {
    id: number;
    name: string;
    slug: string;
    countries: {
      id: number;
      name: string;
      slug: string;
    }[];
  }[];
  tour: {
    current_year: number;
    next_year: number;
    regions: {
      id: number;
      name: string;
      slug: string;
      countries: {
        id: number;
        name: string;
        slug: string;
      }[];
    }[];
    tours: {
      id: number;
      month: string;
      title: string;
      status: string;
      start_date: string;
      end_date: string;
      slug: string;
      header_image: string;
      duration: {
        nights: [];
        days: [];
      };
      permalink: string;
      publish_date: string;
      price: string;
      content: string;
    }[];
  };
  selectedYear: number;
  setSelectedYear: React.Dispatch<React.SetStateAction<number>>;
  selectedTour: string;
  setSelectedTour: React.Dispatch<React.SetStateAction<string>>;
  selectedCountry: string;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string>>;
  getAPIData: (year: number, region: string, month: string) => Promise<any>;
  setTours: React.Dispatch<
    React.SetStateAction<
      {
        id: number;
        month: string;
        title: string;
        status: string;
        start_date: string;
        end_date: string;
        slug: string;
        header_image: string;
        duration: {
          nights: [];
          days: [];
        };
        permalink: string;
        publish_date: string;
        price: string;
        content: string;
      }[]
    >
  >;
};

const FilterMobile = ({
  filter,
  setFilter,
  selectedMonth,
  setSelectedMonth,
  regions,
  tour,
  selectedYear,
  setSelectedYear,
  selectedTour,
  setSelectedTour,
  selectedCountry,
  setSelectedCountry,
  getAPIData,
  setTours
}: FilterSectionProps) => {
  return (
    <div className="after:bg-plaster fixed inset-0 z-10 w-full bg-opacity-100 px-6 py-8 after:fixed after:inset-0 after:z-[-1] after:h-full after:w-full after:opacity-45 after:content-['']">
      <div className="flex h-full flex-col gap-5 overflow-auto rounded-xl bg-white p-5">
        <div>
          <div className="flex flex-row justify-between">
            <h3 className="text-xl text-neutral-900">Filter</h3>
            <div>
              <Image
                onClick={() => setFilter(!filter)}
                src={cross}
                alt="cross"
                className="h-5 w-5"
                height={20}
                width={20}
              />
            </div>
          </div>
          <FilterSection
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
            regions={regions}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            selectedTour={selectedTour}
            setSelectedTour={setSelectedTour}
            tour={tour}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
            getAPIData={getAPIData}
            setTours={setTours}
          />
        </div>
        {/* <Button styles="self-end">Apply</Button> */}
      </div>
    </div>
  );
};

export default FilterMobile;
