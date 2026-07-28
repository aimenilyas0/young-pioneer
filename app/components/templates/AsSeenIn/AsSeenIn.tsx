"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Divider } from "@/app/components";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css/free-mode";

type AsSeenInProps = {
  logos: {
    id: number;
    logo_image: string;
    logo_link: string;
  }[];
};

export default function AsSeenIn({ logos }: AsSeenInProps) {
  return (
    <section className="bg-white">
      <Divider space="pt-10 md:pt-20" />
      <Container>
        <h2 className="mb-5 text-2xl font-medium uppercase xs:text-3xl md:mb-16">
          as seen in
        </h2>
        <div className="rounded-lg  pb-3">
          <div className="mt-4 flex flex-row flex-wrap items-center justify-between gap-2.5">
            <Swiper
              slidesPerView="auto"
              spaceBetween={20}
              loop={true}
              speed={3000}
              centeredSlides={true}
              breakpoints={{
                768: {
                  spaceBetween: 50,
                },
              }}
              autoplay={{
                delay: 500,
                disableOnInteraction: true,
                stopOnLastSlide: false,
                pauseOnMouseEnter: true,
              }}
              modules={[Autoplay, Navigation]}
              className="mySwiper swiper-transitions"
            >
              {logos?.map((value) => (
                <SwiperSlide key={value.id}>
                  <Link href={value.logo_link} target="_blank">
                    <div className="h-12 w-auto">
                      <Image
                        src={value.logo_image}
                        alt="Company Logo.png"
                        width={300}
                        height={300}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Container>
      <Divider space="pt-10 md:pt-20" />
    </section>
  );
}
