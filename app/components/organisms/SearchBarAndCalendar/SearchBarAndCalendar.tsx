"use client";
import React from "react";
import Image from "next/image";

import { Button } from "@/app/components";

import calendarPlus from "../../../../public/images/CalendarPlus.svg";
import magnifyingGlass from "../../../../public/images/MagnifyingGlass.svg";

type SearchBarAndCalendarProps = {
  selectedMonth: string;
  selectedTour: string;
  setSelectedMonth: React.Dispatch<React.SetStateAction<string>>;
  setSelectedTour: React.Dispatch<React.SetStateAction<string>>;
  tour: {
    current_year: number;
    next_year: number;
    regions: {
      id: number;
      name: string;
      slug: string;
      countries: [];
    }[];
    tours: {
      id: number;
      month: string;
      title: string;
      status: string;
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
      slug: string;
    }[];
  };
};

const SearchBarAndCalendar = ({
  selectedMonth,
  selectedTour,
  setSelectedMonth,
  setSelectedTour,
  tour,
}: SearchBarAndCalendarProps) => {
  const uniqueTours: any[] = [];
  const encounteredMonths: string[] = [];
  const monthToNum: string[] = ['january', 'february', 'march', 'april', 'may', 'jun', 'july', 'august', 'september', 'october', 'november', 'december'];

  tour?.tours
    ?.sort((a, b) => monthToNum.indexOf(a.month) - monthToNum.indexOf(b.month))
    .forEach((data) => {
      if (!encounteredMonths.includes(data.month)) {
        uniqueTours.push(data);
        encounteredMonths.push(data.month);
      }
    });

  const handleSelectChangeRegion = (event: { target: { value: any } }) => {
    const selectedValue = event.target.value;
    setSelectedTour(selectedValue);
  };

  const handleSelectChangeMonth = (event: { target: { value: any } }) => {
    const selectedValue = event.target.value;
    setSelectedMonth(selectedValue);
  };

  return (
    <div className="grid w-[calc(100%+40px)] -translate-x-5 grid-flow-row sm:items-center sm:justify-normal md:mx-auto md:w-full md:max-w-[765px] md:translate-x-0">
      <div className="bg-skin mt-5 flex flex-col px-5 py-5 transition-all sm:flex-row sm:items-center sm:gap-5 sm:rounded-[10px]">
        <div className="flex flex-row gap-2 rounded-lg bg-white px-2 py-2.5 text-neutral-400 focus-within:border-gray-300">
          <Image
            src={magnifyingGlass}
            alt="Calendar Plus.png"
            height={20}
            width={20}
          />
          <select
            onChange={handleSelectChangeRegion}
            className="w-full border-none bg-transparent text-sm outline-none placeholder:font-normal placeholder:text-charcoal"
          >
            <option value="">Anywhere</option>
            {tour?.regions?.map((data) => (
              <option key={data.id} value={data.slug}>
                {data.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3 md:w-1/2 md:flex-nowrap md:gap-x-3">
          <div className="relative rounded-md border-2 border-c-gray bg-white px-3 py-2.5 text-neutral-400 transition-all focus-within:border-gray-300 xs:w-1/2 lg:w-8/12">
            <Image
              src={calendarPlus}
              alt="Calendar Plus.png"
              className="absolute left-3 top-1/2 -translate-y-1/2"
              height={20}
              width={20}
            />
            <select
              onChange={handleSelectChangeMonth}
              className="w-full border-none bg-transparent px-5 text-sm outline-none placeholder:font-normal placeholder:text-charcoal"
            >
              <option value="">Anytime</option>
              {Array.isArray(tour?.tours) &&
                uniqueTours?.map((data) => (
                  <option key={data.id} value={data.month}>
                    {data.month.toString().charAt(0).toUpperCase() +
                      data.month.toString().slice(1)}
                  </option>
                ))}
            </select>
          </div>
          <Button href="/international-tours" styles="py-2.5">
            Search
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchBarAndCalendar;
