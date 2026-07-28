"use client";

import React, { useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import MyContext from "@/app/context/context";
import { useRouter } from "next/navigation";

type DestinationsListProps = {
  onClose: () => void;
  destinations: {
    destination_id: number;
    destination_name: string;
    destination_flag: string;
    destination_slug: string;
    region_slug: string;
  }[];
};

const DestinationsList = ({ onClose, destinations }: DestinationsListProps) => {
  const { setSelectedCountry, setSelectedTour, setSelectedMonth } =
    useContext(MyContext);

  const router = useRouter();

  const handleOnClickDestinations = (country: string, region: string) => {
    if (country && region) {
      setSelectedCountry(country);
      setSelectedTour(region);
      setSelectedMonth("");
      router.push("/international-tours");
    }
  };

  return (
    <div className="z-1003 fixed inset-0 hidden items-center justify-center bg-black bg-opacity-50 md:flex">
      <div className="min-w-156 lg:min-w-207 rounded-lg-1 h-150 flex flex-col gap-y-11 bg-white px-18 py-14 shadow-md">
        <h2 className="sm:text-2xl-2 text-2xl font-semibold">Destinations</h2>
        <div className="max-h-119 custom-scrollbar grid grid-cols-2 justify-items-center gap-y-5 overflow-y-scroll sm:grid-cols-3">
          {destinations?.map((value) => (
            <div
              key={value.destination_id}
              className="flex w-full max-w-36 cursor-pointer flex-row items-center justify-start gap-1"
              onClick={() =>
                handleOnClickDestinations(
                  value.destination_slug,
                  value.region_slug,
                )
              }
            >
              <div className="h-5 w-5 border-[2px]">
                <Image
                  src={value.destination_flag}
                  alt="Flag.png"
                  width={20}
                  height={20}
                  className="h-full w-full object-cover"
                />
              </div>
              {value.destination_name}
            </div>
          ))}
        </div>
        <button
          className="mt-auto self-end rounded-[20px] bg-rose-500 px-4 py-2 text-rose-200"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default DestinationsList;
