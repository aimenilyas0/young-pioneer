"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";
import { FeaturedTourCard } from "@/app/components";

import "swiper/css/free-mode";

type Slide = {
  tour_id: number;
  tour_title: string;
  tour_start_date?: string;
  tour_end_date?: string;
  tour_header_image: string;
  // tour_duration?: string;
  tour_duration?: {
    nights: string[];
    days: string[];
  };
  tour_content: string;
  tour_permalink: string;
  tour_slug: string;
  tour_status: string;
  tour_price: string;
};

type extension = {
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

type HomeFeaturedToursProps = {
  toursData?: Slide[];
  name?: string;
  setExtendedTours?: React.Dispatch<React.SetStateAction<extension[]>>;
  extendedTours?: {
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
  extensions?: extension[];
};

const FeaturedTourSlider = ({
  toursData,
  name,
  setExtendedTours,
  extendedTours,
  extensions,
}: HomeFeaturedToursProps) => {
  const [isClicked, setIsClicked] = useState<number[]>([]);

  const handleOnClickAdd = (
    index: number,
    tour: {
      tour_id: number;
      tour_title: string;
      tour_permalink: string;
      tour_featured_image: string;
      tour_header_image: string;
      tour_slug: string;
      tour_content: string;
      tour_status: string;
      tour_price: string;
    },
  ) => {
    if (!isClicked.includes(index)) {
      setIsClicked?.((prevIndex: any) => [...prevIndex, index]);
    } else {
      const newData = isClicked?.filter((val) => val !== index);
      setIsClicked(newData);
    }
    if (!extendedTours?.includes(tour)) {
      setExtendedTours?.((prevTours: any) => [...prevTours, tour]);
    } else {
      const newData = extendedTours?.filter(
        (val) => val.tour_id != tour.tour_id,
      );
      setExtendedTours && setExtendedTours(newData);
    }
  };

  return (
    <div>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        freeMode={true}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[FreeMode, Autoplay]}
        className="mySwiper"
      >
        {name !== "tour extensions" ? (
          toursData?.map((tourData) => (
            <SwiperSlide className="flex w-full" key={tourData.tour_id}>
              <FeaturedTourCard tourData={tourData} />
            </SwiperSlide>
          ))
        ) : (
          <>
            {extensions?.map((tourData, index) => (
              <SwiperSlide className="flex w-full" key={tourData.tour_id}>
                <div className="flex flex-col gap-2">
                  <FeaturedTourCard
                    tourData={tourData}
                    key={tourData.tour_id}
                  />
                  <div>
                    <button
                      onClick={() => handleOnClickAdd(index + 1, tourData)}
                      className={`${isClicked.find((val) => val - 1 === index) ? "bg-blue-500" : "bg-rose-500"} mt-2 cursor-pointer rounded-xl px-5 py-3 text-white`}
                    >
                      {isClicked.find((val) => val - 1 === index)
                        ? "Added"
                        : "Add"}
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </>
        )}
      </Swiper>
    </div>
  );
};

export default FeaturedTourSlider;
