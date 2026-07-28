"use client";

import React, { useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import parse from "html-react-parser";

import { Container, FilterMobile, FilterSection } from "@/app/components";
import TourCards from "../../organisms/InternationalTours/DetailedTours/TourCards";

import MyContext from "@/app/context/context";

import funnel from "../../../../public/images/Funnel.svg";
import listDashes from "../../../../public/images/ListDashes.svg";
import gridView from "../../../../public/images/SquaresFour.svg";

type tourType = {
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
};

type HeroSectionProps = {
  content: string;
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
  blogs?: {
    post_id: number;
    post_title: string;
    post_categories: string[];
    post_slug: string;
    post_permalink: string;
    post_author: string;
    post_content: string;
    post_date: string;
    post_thumbnail: string;
  }[];
  filter?: boolean;
  setFilter?: React.Dispatch<React.SetStateAction<boolean>>;
  name: string;
  getAPIData?: (year: number, region: string, month: string) => Promise<any>;
};

const heading = ["Date", "Tour Name", "Price"];
const smallTableData = ["start_date", "title", "price"];

const largeTableData = [
  "start_date",
  "end_date",
  "title",
  "duration[nights]",
  "price",
];

const largeHeading = [
  "Start Date",
  "End Date",
  "Tour Name",
  "Total Nights",
  "Price",
];

const HeroSection = ({
  filter,
  setFilter,
  tour,
  content,
  name,
  blogs,
  getAPIData,
}: HeroSectionProps) => {
  const {
    selectedMonth,
    selectedTour,
    setSelectedMonth,
    setSelectedTour,
    selectedCountry,
    setSelectedCountry,
  } = useContext(MyContext);

  const [selectedYear, setSelectedYear] = useState(tour?.current_year);
  const [listView, setListView] = useState(false);
  const [tours, setTours] = useState(tour?.tours);
  const pathname = usePathname();

  const handleFilterClick = () => {
    if (setFilter) {
      setFilter(!filter);
    }
  };

  const handleTours = useCallback(async () => {
    if (getAPIData && selectedTour && selectedMonth && setTours) {
      const newData = await getAPIData(
        selectedYear,
        selectedTour,
        selectedMonth,
      );
      setTours(newData?.tours);
    } else if (getAPIData && selectedCountry && selectedYear && setTours) {
      const newData = await getAPIData(
        selectedYear,
        selectedCountry,
        selectedMonth,
      );
      setTours(newData?.tours);
    }
  }, [selectedYear, selectedTour, selectedMonth, selectedCountry, getAPIData]);

  useEffect(() => {
    handleTours();
  }, [handleTours]);

  return (
    <>
      <Container>
        <div className="flex flex-row gap-10 pb-28 pt-2">
          {(pathname === "/international-tours" ||
            pathname === "/north-korea-tours") &&
            getAPIData &&
            setTours && (
              <div className="hidden w-full max-w-[300px] lg:block">
                <FilterSection
                  tour={tour}
                  selectedMonth={selectedMonth}
                  setSelectedMonth={setSelectedMonth}
                  regions={tour?.regions}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  selectedTour={selectedTour}
                  setSelectedTour={setSelectedTour}
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  getAPIData={getAPIData}
                  setTours={setTours}
                />
              </div>
            )}
          <div className="tours-content-container flex flex-col gap-y-3 lg:pr-4 xl:pr-0">
            <div className="flex flex-col gap-y-3">
              <h1 className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl">
                {name}
              </h1>
              <div className="tours group-tours-content">
                <div className="flex flex-col gap-y-3 text-charcoal">
                  {parse(content)}
                </div>
              </div>
            </div>
            {(pathname === "/international-tours" ||
              pathname === "/north-korea-tours") && (
              <div className="mt-2 flex flex-row items-center justify-between">
                <h2 className="text-2xl font-semibold">
                  {!selectedMonth.length
                    ? ""
                    : selectedMonth.toLocaleUpperCase()}
                </h2>
                <div className="flex flex-row items-center gap-2">
                  {(pathname === "/international-tours" ||
                    pathname === "/north-korea-tours") && (
                    <Image
                      className="lg:hidden"
                      src={funnel}
                      alt="Funnel.png"
                      onClick={handleFilterClick}
                      height={30}
                      width={30}
                    />
                  )}
                  <h3 className="!mt-0 hidden lg:block">
                    {listView ? "List View" : "Grid View"}
                  </h3>
                  <Image
                    src={listView ? gridView : listDashes}
                    alt="List Dashes"
                    className="cursor-pointer"
                    onClick={() => setListView(!listView)}
                    height={30}
                    width={30}
                  />
                </div>
              </div>
            )}
            {filter &&
              (pathname === "/international-tours" ||
                pathname === "/north-korea-tours") &&
              setFilter &&
              getAPIData &&
              setTours && (
                <FilterMobile
                  tour={tour}
                  filter={filter}
                  setFilter={setFilter}
                  selectedMonth={selectedMonth}
                  setSelectedMonth={setSelectedMonth}
                  regions={tour?.regions}
                  selectedTour={selectedTour}
                  setSelectedTour={setSelectedTour}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  getAPIData={getAPIData}
                  setTours={setTours}
                />
              )}
            {tours?.length >= 1 ? (
              <TourCards
                key={JSON.stringify(tours)}
                listView={listView}
                tours={tours}
                heading={heading}
                largeHeading={largeHeading}
                selectedMonth={selectedMonth}
                smallTableData={smallTableData}
                largeTableData={largeTableData}
              />
            ) : (
              <p className="py-10 text-center text-[14px] font-bold text-rose-500">
                No Tours to show.
              </p>
            )}
          </div>
        </div>
      </Container>
    </>
  );
};

export default HeroSection;
