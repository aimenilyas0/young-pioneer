"use client";

import React from "react";

import { RadioInput } from "../..";

type FilterSectionProps = {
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
      slug: string;
      start_date: string;
      end_date: string;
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
        slug: string;
        start_date: string;
        end_date: string;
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

const FilterSection = ({
  selectedMonth,
  setSelectedMonth,
  regions,
  selectedYear,
  setSelectedYear,
  selectedTour,
  setSelectedTour,
  tour,
  selectedCountry,
  setSelectedCountry,
  getAPIData,
  setTours,
}: FilterSectionProps) => {
  const uniqueTours: any[] = [];
  const encounteredMonths: string[] = [];

  tour?.tours?.forEach((data) => {
    if (!encounteredMonths.includes(data.month.toLocaleLowerCase())) {
      uniqueTours.push(data);
      encounteredMonths.push(data.month.toLocaleLowerCase());
    }
  });

  const handleOnClickCountry = async (slug: string, name: string) => {
    setSelectedCountry(slug);
    const data = await getAPIData(
      selectedYear,
      slug,
      selectedMonth ? selectedMonth : "",
    );
    setTours(data?.tours);
  };

  const handleOnClickRegion = async (slug: string, name: string) => {
    if (name === "All Tours") {
      setSelectedMonth("");
      setSelectedTour(slug);
      setSelectedCountry("");
      const data = await getAPIData(selectedYear, "all", "");
      setTours(data?.tours);
    } else {
      setSelectedTour(slug);
      const data = await getAPIData(
        selectedYear,
        slug,
        selectedMonth ? selectedMonth : "",
      );
      setTours(data?.tours);
    }
  };

  const handleOnClickYear = async (year: number) => {
    setSelectedYear(year);
    const data = await getAPIData(
      year,
      selectedTour,
      selectedMonth ? selectedMonth : "",
    );
    setTours(data?.tours);
  };

  const handleOnClickMonth = async (month: string) => {
    setSelectedMonth(month.toLocaleLowerCase());
    const data = await getAPIData(
      selectedYear,
      selectedTour,
      month.toLocaleLowerCase(),
    );
    setTours(data?.tours);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium uppercase text-bold-black">Year</h3>
        <div className="ml-2.5 mt-2 space-y-2.5 ">
          <RadioInput
            name="year"
            value={tour?.current_year}
            label={tour?.current_year}
            id={`${tour?.current_year}`}
            selectedOption={selectedYear}
            setSelectedOption={setSelectedYear}
            checked={selectedYear === tour?.current_year}
            handleOnClick={() => handleOnClickYear(tour?.current_year)}
          />
          <RadioInput
            name="year"
            value={tour?.next_year}
            label={tour?.next_year}
            id={`${tour?.next_year}`}
            selectedOption={selectedYear}
            setSelectedOption={setSelectedYear}
            checked={selectedYear === tour?.next_year}
            handleOnClick={() => handleOnClickYear(tour?.current_year)}
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium uppercase text-bold-black">type</h3>
        <div className="ml-2.5 mt-2 space-y-2.5">
          {[
            {
              name: "All Tours",
              id: "all-tours",
              slug: "all",
              countries: [],
            },
            ...regions.map((region) => ({
              name: region.name,
              id: region.id,
              slug: region.slug,
              countries: region.countries,
            })),
          ].map((tour) => (
            <div key={tour.id}>
              <RadioInput
                name="region"
                value={tour.slug}
                label={tour.name}
                id={`${tour?.id}`}
                selectedOption={selectedTour}
                setSelectedOption={setSelectedTour}
                checked={selectedTour === tour.slug}
                handleOnClick={() => handleOnClickRegion(tour.slug, tour.name)}
              />
              {selectedTour === tour.slug &&
                tour.countries.length >= 1 &&
                tour.countries.map((country) => (
                  <div
                    className="h-auto overflow-auto bg-white pl-5"
                    key={country.id}
                  >
                    <RadioInput
                      name="country"
                      value={country.slug}
                      label={country.name}
                      id={`${country.id}`}
                      key={country.id}
                      selectedOption={selectedCountry}
                      setSelectedOption={setSelectedCountry}
                      checked={selectedCountry === country.slug}
                      handleOnClick={() =>
                        handleOnClickCountry(country.slug, country.name)
                      }
                    />
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-medium uppercase text-bold-black">month</h3>
        <div className="flex flex-row flex-wrap justify-start gap-2 pt-2">
          {Array.isArray(tour?.tours) &&
            uniqueTours?.map((data) => (
              <span
                key={data.id}
                className={`cursor-pointer rounded-2xl bg-plaster px-2.5 text-sm uppercase text-charcoal transition-all ${selectedMonth === data.month.toLocaleLowerCase() ? "bg-primary-500 text-white" : ""}`}
                onClick={() => handleOnClickMonth(data.month)}
              >
                {data?.month.slice(0, 3)}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
