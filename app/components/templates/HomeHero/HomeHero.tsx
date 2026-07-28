"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Carousel from "react-multi-carousel";

import { Container, Button } from "@/app/components";

import BookTour from "../../organisms/BookTour/BookTour";

import "react-toastify/dist/ReactToastify.css";
import SmoothScrollLink from "../../atoms/SmoothScrollLink/SmoothScrollLink";

type SliderImageProps = {
  slider_image: string;
  link_redirect: string;
  slider_heading: string;
  slider_sub_heading: string;
};

interface HeroSectionProps {
  sliderImages: SliderImageProps[];
}

const HomeHero: React.FC<HeroSectionProps> = ({ sliderImages }) => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 0 },
      items: 1,
    },
  };

  if (!sliderImages || sliderImages?.length === 0) {
    return (
      <div className="bg-zinc-100 py-96 text-center font-bold text-rose-500">
        Loading.......
      </div>
    );
  }

  return (
    <section className="relative cursor-pointer bg-zinc-100">
      <Carousel responsive={responsive} autoPlay autoPlaySpeed={10000} infinite>
        {sliderImages?.map((data, index) => (
          <div key={index}>
            <Link
              href={`${data.link_redirect}`}
              className="relative after:absolute after:inset-0 after:bg-black after:opacity-20 after:content-['']"
            >
              <div className="h-[430px] w-full cursor-pointer sm:h-[530px] md:h-[700px] lg:h-[900px]">
                <Image
                  src={data.slider_image}
                  width={1440}
                  height={1080}
                  alt="YPT background"
                  className="h-full w-full bg-cover bg-center bg-no-repeat object-cover"
                />
              </div>
            </Link>
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 text-white">
              <Container>
                <div className="slick-caption">
                  <div className="transition-all">
                    <div className="w-2/3 md:w-1/2">
                      <h1 className="w-full text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                        {data.slider_heading}
                      </h1>
                      <h2 className="mb-4 mt-1.5 w-3/4 text-sm font-semibold md:text-xl lg:text-2xl">
                        {data.slider_sub_heading}
                      </h2>
                      <SmoothScrollLink href="#maps">
                        <Button>Destinations</Button>
                      </SmoothScrollLink>
                    </div>
                  </div>
                </div>
              </Container>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  );
};

export default HomeHero;
