"use client";
import React, { useContext, useState } from "react";

import {
  Container,
  DestinationsList,
  SearchBarAndCalendar,
  WorldMap,
  Button,
  Divider,
} from "@/app/components";
import { useMediaQuery } from "@/app/hooks";
import MyContext from "@/app/context/context";

type HomeYPTDestinationsProps = {
  destinations: {
    destination_id: number;
    destination_name: string;
    destination_flag: string;
    destination_slug: string;
    region_slug: string;
  }[];
  worldMap: {
    value: number;
    country: string;
    slug: string;
    region: string;
    country_name: string;
  }[];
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

const HomeYPTDestinations = ({
  destinations,
  tour,
  worldMap,
}: HomeYPTDestinationsProps) => {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { selectedMonth, selectedTour, setSelectedMonth, setSelectedTour } =
    useContext(MyContext);
  const xs = useMediaQuery("(min-width:400px)");
  const sm = useMediaQuery("(min-width:640px)");
  const md = useMediaQuery("(min-width:768px)");

  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <section className="bg-white pb-10">
      <Divider space="pt-9 sm:pt-16 md:pt-20 lg:pt-24" />
      <Container>
        <div id="maps">
          <div className="mb-3 flex flex-row items-center justify-between">
            <h2 className="text-2xl uppercase xs:text-3xl">YPT Destinations</h2>
            <Button
              onClick={() => setIsModalOpen(true)}
              styles="hidden md:flex"
            >
              Destinations List
            </Button>
          </div>
          <div onClick={() => setIsModalOpen(false)}>
            <WorldMap
              search={search}
              sm={sm}
              md={md}
              xs={xs}
              worldMap={worldMap}
            />
            <SearchBarAndCalendar
              selectedMonth={selectedMonth}
              selectedTour={selectedTour}
              setSelectedMonth={setSelectedMonth}
              setSelectedTour={setSelectedTour}
              tour={tour}
            />
            {isModalOpen && (
              <DestinationsList
                onClose={handleModalToggle}
                destinations={destinations}
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeYPTDestinations;
