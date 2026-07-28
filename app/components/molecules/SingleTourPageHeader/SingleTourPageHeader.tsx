"use client";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";
import CrestCircularLeft from "@/public/icons/regular/CricularArrows/CaretCircularLeft";
import CrestCircularRight from "@/public/icons/regular/CricularArrows/CaretCircularRight";

type SingleTourPageHeaderProps = {
  details: {
    id: number;
    name: string;
    link: string;
  }[];
  selectedDetail: string;
  setSelectedDetail: React.Dispatch<React.SetStateAction<string>>;
};

const SingleTourPageHeader = ({
  details,
  selectedDetail,
  setSelectedDetail,
}: SingleTourPageHeaderProps) => {
  const [swiper, setSwiper] = useState<any>(null);

  const goNext = () => {
    swiper.slideNext();
  };

  const goPrev = () => {
    swiper.slidePrev();
  };
  return (
    <React.Fragment>
      <div className="lg:hidden">
        <button
          className="absolute -top-0.5 left-0 z-10 xs:left-0 lg:hidden"
          onClick={goPrev}
        >
          <CrestCircularLeft />
        </button>
        <button
          className="absolute -top-0.5 right-0 z-10 lg:hidden"
          onClick={goNext}
        >
          <CrestCircularRight />
        </button>
        <Swiper
          slidesPerView={"auto"}
          modules={[Pagination, Navigation]}
          onSwiper={(swiper) => setSwiper(swiper)}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
          }}
          breakpoints={{
            280: {
              centeredSlides: true,
            },
            1024: {
              centeredSlides: false,
            },
          }}
          className="mySwiper"
        >
          {details.map((data: { id: number; name: string; link: string }) => (
            <SwiperSlide key={data.id}>
              <div key={data.id} className="px-4">
                <Link href={data.link}>
                  <h1
                    onClick={() => setSelectedDetail(data.name)}
                    className="py-2 text-neutral-900"
                  >
                    {data.name}
                  </h1>
                </Link>
                {selectedDetail === data.name && (
                  <div className=" bg-red-500 py-[1px]" />
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="hidden lg:flex lg:flex-row lg:justify-between">
        {details.map((data: { id: number; name: string; link: string }) => (
          <div key={data.id} className="px-3">
            <Link href={data.link}>
              <h1
                onClick={() => setSelectedDetail(data.name)}
                className="py-2 text-neutral-900"
              >
                {data.name}
              </h1>
            </Link>
            {selectedDetail === data.name && (
              <div className=" bg-red-500 py-[1px]" />
            )}
          </div>
        ))}
      </div>
    </React.Fragment>
  );
};

export default SingleTourPageHeader;
