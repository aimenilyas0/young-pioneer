import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";

import "swiper/css/free-mode";

type GallerySliderProps = {
  images: string[];
};

const GallerySlider = ({ images }: GallerySliderProps) => {
  return (
    <div className="lg:hidden">
      <Swiper
        key={Math.random()}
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
        {images?.map((data) => (
          <SwiperSlide
            className="flex !h-[315px] !w-[300px]"
            key={Math.random()}
          >
            <div className="relative h-full" key={data}>
              <Image
                width={1000}
                height={1000}
                src={data}
                alt="Gallery.png"
                className="h-full w-full rounded-2xl object-cover"
              />
              {/* <p className="absolute left-2 top-0 text-[32px] font-bold text-white sm:left-4 sm:top-2">
                {data.caption}
              </p> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default GallerySlider;
