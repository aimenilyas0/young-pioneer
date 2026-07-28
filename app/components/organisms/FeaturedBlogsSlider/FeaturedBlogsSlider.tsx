"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";
import { FeaturedBlogCard } from "@/app/components";

import "swiper/css/free-mode";
import "react-multi-carousel/lib/styles.css";

type Slide = {
  post_id: number;
  post_title: string;
  post_categories: string[];
  post_slug: string;
  post_permalink: string;
  post_author: string;
  post_content: string;
  post_date: string;
  post_thumbnail: string;
};

type FeaturedBlogsSliderProps = {
  blogs: Slide[];
};

const FeaturedBlogsSlider = ({ blogs }: FeaturedBlogsSliderProps) => {
  return (
    <div className="sm:hidden">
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
        {blogs.map((tourData) => (
          <SwiperSlide key={tourData.post_id} className="flex w-full">
            <FeaturedBlogCard blog={tourData} key={tourData.post_id} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeaturedBlogsSlider;
