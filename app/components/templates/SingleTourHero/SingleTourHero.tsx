"use client";

import React, { useState } from "react";
import DOMPurify from "dompurify";
import parse from "html-react-parser";
import Image from "next/image";

import SingleTourPageHeader from "../../molecules/SingleTourPageHeader/SingleTourPageHeader";
import Gallery from "../InternationalTours/Gallery";
import { FeaturedTours } from "../..";
import BookTour from "../../organisms/BookTour/BookTour";
import BookingCards from "../../molecules/BookingCards/BookingCards";

import carteUp from "../../../../public/images/CaretUp.svg";
import Container from "../../atoms/Container/Container";

const details = [
  {
    id: 1,
    name: "Trip Summary",
    link: "#trip-summary",
  },
  {
    id: 2,
    name: "Trip Overview",
    link: "#trip-overvieww",
  },
  {
    id: 3,
    name: "Tour Highlights",
    link: "#tour-highlights",
  },
  {
    id: 4,
    name: "Itinerary",
    link: "#itinerary",
  },
  {
    id: 5,
    name: "Inclusions and Exclusions",
    link: "#inclusion-and-exclusions",
  },
  {
    id: 6,
    name: "Dates and Availability",
    link: "#dates-and-availability",
  },
];

type Slide = {
  tour_id: number;
  tour_title: string;
  tour_permalink: string;
  tour_featured_image: string;
  tour_header_image: string;
  tour_slug: string;
  tour_content: string;
  tour_status: string;
  tour_price: string;
};

type itineraryDiv = {
  day: string;
  date: string;
  content: string;
};

type SingleTourHeroProps = {
  tour: {
    tour_id: number;
    tour_title: string;
    tour_author: string;
    tour_date: string;
    tour_header_image: string;
    tour_price: string;
    tour_status: string;
    tour_start_date: string;
    tour_end_date: string;
    tour_duration: string;
    tour_map: string;
    tour_includes: string;
    tour_excludes: string;
    tour_highlights: [];
    tour_gallery: [];
    tour_extension: {
      tour_id: number;
      tour_title: string;
      tour_permalink: string;
      tour_featured_image: string;
      tour_header_image: string;
      tour_slug: string;
      tour_content: string;
      tour_status: string;
      tour_price: string;
    }[];
    tour_content: string;
    tour_itinerary_details: {
      day: string;
      date: string;
      content: string;
    }[];
    related_tours: {
      id: number;
      month: string;
      slug: string;
      title: string;
      start_date: string;
      end_date: string;
      header_image: string;
      status: string;
      duration: {
        nights: string[];
        days: string[];
      };
      permalink: string;
      publish_date: string;
      price: string;
      content: string;
    }[];
  };
};

const SingleTourHero = ({ tour }: SingleTourHeroProps) => {
  const [selectedDetail, setSelectedDetail] = useState("Trip Summary");
  const [extendedTours, setExtendedTours] = useState<Slide[]>([]);
  const [selectedDay, setSelectedDay] = useState<itineraryDiv[]>([]);

  const content = DOMPurify.sanitize(tour?.tour_content as string);

  const handleOnClickDay = (itinerary: itineraryDiv) => {
    if (selectedDay.some((day) => day.date === itinerary.date)) {
      setSelectedDay(selectedDay.filter((val) => val.date !== itinerary.date));
    } else {
      setSelectedDay((prevValue) => [...prevValue, itinerary]);
    }
  };

  return (
    <div className="pt-2.5">
      <BookTour tourName={tour?.tour_title} data={extendedTours} />
      <Container>
        <div className="tours-container flex flex-col gap-y-7 lg:pr-3 xl:pr-0">
          <div className="cursor-pointer rounded-t-lg bg-[#EFDCC4] px-3">
            <div className="relative w-full max-w-[380px] px-5 xs:max-w-[620px] sm:max-w-[750px] md:max-w-[1000px] lg:hidden">
              <SingleTourPageHeader
                details={details}
                selectedDetail={selectedDetail}
                setSelectedDetail={setSelectedDetail}
              />
            </div>
            <div className="hidden w-full max-w-[1300px] lg:block">
              <SingleTourPageHeader
                details={details}
                selectedDetail={selectedDetail}
                setSelectedDetail={setSelectedDetail}
              />
            </div>
          </div>
          <h1
            id="trip-summary"
            className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl"
          >
            {tour?.tour_title}
          </h1>
          <div className="tours-content-container group-tours-content mb-12 flex flex-col gap-y-3 text-slate-500">
            {parse(content)}
          </div>
          {tour?.tour_map && (
            <div id="trip-overview" className="pb-5">
              <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                trip overview
              </h2>
              <div className="tours-content-container group-tours-content mb-12 flex flex-col gap-y-3 sm:flex-row">
                <div className="rounded-l-xl bg-white px-12 py-10 lg:w-2/6">
                  <div className="flex flex-row gap-x-16 gap-y-12">
                    <div className="flex flex-col">
                      <h4>Start Date</h4>
                      <p className="text-charcoal">{tour?.tour_start_date}</p>
                    </div>
                    <div className="flex flex-col">
                      <h4>End Date</h4>
                      <p className="text-charcoal">{tour?.tour_end_date}</p>
                    </div>
                  </div>
                  <div className="flex flex-row gap-10 py-10">
                    <div className="flex flex-col">
                      <h4>Price</h4>
                      <p className="text-charcoal">{tour?.tour_price}</p>
                    </div>
                  </div>
                </div>
                <div className="max-h-[400px] w-full overflow-hidden lg:w-4/6">
                  <Image
                    src={tour?.tour_map}
                    className="h-full w-full rounded-r-xl object-cover"
                    alt="Map.png"
                    height={1000}
                    width={1000}
                  />
                </div>
              </div>
            </div>
          )}
          {tour?.tour_itinerary_details.length >= 1 && (
            <div id="itinerary" className="pb-5">
              <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                itinerary
              </h2>
              {tour?.tour_itinerary_details.map((itinerary, index) => (
                <div
                  className="tours-content-container group-tours-content cursor-pointer py-5 transition-all"
                  onClick={() => handleOnClickDay(itinerary)}
                  key={index + 1}
                >
                  <div className="flex flex-row items-center justify-between">
                    <div className="flex flex-row gap-2">
                      <h3 className="!m-0">Day {index + 1}:</h3>
                      <h4 className="!m-0 text-rose-500">{itinerary.day}</h4>
                    </div>
                    <div className={`flex cursor-pointer flex-row gap-2`}>
                      <p className="text-slate-500">{itinerary.date}</p>
                      <Image
                        src={carteUp}
                        alt="arrow"
                        className={`transition-all ${selectedDay?.includes(itinerary) ? "rotate-180" : ""}`}
                        height={20}
                        width={20}
                      />
                    </div>
                  </div>
                  {!selectedDay?.includes(itinerary) && (
                    <div className="independent-tours-content py-5 text-slate-500">
                      {parse(itinerary.content)}
                    </div>
                  )}
                  <div className="w-full bg-slate-500 py-[1px]" />
                </div>
              ))}
            </div>
          )}
          {tour?.tour_highlights && (
            <div
              id="tour-highlights"
              className="tours-content-container group-tours-content pb-5"
            >
              <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                highlights
              </h2>
              <ul className="list-disc px-5 text-[16px] text-neutral-900">
                {tour?.tour_highlights.map((data, index) => (
                  <li key={index} className="text-slate-500">
                    {data}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {Array.isArray(tour?.tour_includes) &&
            Array.isArray(tour?.tour_excludes) &&
            tour?.tour_includes.length >= 1 &&
            tour?.tour_excludes.length >= 1 && (
              <div id="inclusion-and-exclusions">
                <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                  inclusions and exclusions
                </h2>
                <div className="tours-content-container group-tours-content flex w-full max-w-[1100px] flex-col gap-10 py-10 lg:flex-row">
                  <div className="rounded-[10px] bg-white px-5 py-10">
                    <h3>Price inclusive of:</h3>
                    <ul className="max-w-fit list-disc px-5 py-2 text-[16px] text-neutral-900">
                      {tour?.tour_includes?.map((data, index) => (
                        <li key={index} className="text-slate-500">
                          {data}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[10px] bg-white px-5 py-10">
                    <h3 className="text-[16px] text-neutral-900">
                      Price Exclusive of:
                    </h3>
                    <ul className="max-w-fit list-disc px-5 py-10 text-[16px] text-neutral-900">
                      {tour?.tour_excludes?.map((data, index) => (
                        <li key={index} className="text-slate-500">
                          {data}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          {tour?.tour_extension?.length >= 1 && (
            <div id="dates-and-availability">
              <FeaturedTours
                extensions={tour?.tour_extension}
                name="tour extensions"
                extendedTours={extendedTours}
                setExtendedTours={setExtendedTours}
              />
            </div>
          )}
          {tour?.related_tours?.length >= 1 && (
            <div>
              <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                Related Tours
              </h2>
              <div className="grid justify-center gap-5 py-20 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {tour?.related_tours?.map((data: any) => (
                  <BookingCards
                    key={data.id}
                    id={data.id}
                    title={data.title}
                    start_date={data.start_date}
                    end_date={data.end_date}
                    header_image={data.header_image}
                    duration={data.duration}
                    permalink={data.permalink}
                    publish_date={data.publish_date}
                    price={data.price}
                    content={data.content}
                    type="tours"
                    slug={data.slug}
                  />
                ))}
              </div>
            </div>
          )}
          {tour?.tour_gallery && <Gallery images={tour?.tour_gallery} />}
        </div>
      </Container>
    </div>
  );
};

export default SingleTourHero;
