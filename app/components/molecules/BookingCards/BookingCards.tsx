"use client";
import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

import crescentVector from "../../../../public/images/NightVector.svg";
import sunVector from "../../../../public/images/DayVector.svg";

import { Button } from "../..";

type BookingCardsProps = {
  id: number;
  month?: string;
  title: string;
  status?: string;
  start_date?: string;
  end_date?: string;
  header_image: string;
  duration?: {
    nights: [];
    days: [];
  };
  permalink: string;
  publish_date?: string;
  price?: string;
  content: string;
  type: string;
  slug: string;
};

const BookingCards = ({
  title,
  start_date,
  end_date,
  header_image,
  duration,
  permalink,
  publish_date,
  price,
  content,
  id,
  status,
  type,
  slug,
}: BookingCardsProps) => {
  const strippedContent = content?.replace(/(<([^>]+)>)/gi, "");
  const pathname = usePathname();

  return (
    <div className="flex max-w-[300px] sm:max-w-full">
      <div className="relative flex w-full flex-col overflow-hidden rounded-xl bg-plaster">
        <div className="h-full max-h-[180px] w-full">
          <Image
            src={header_image}
            alt={title}
            width={300}
            height={300}
            className="h-full w-full object-cover"
          />
        </div>
        {type === "tours" && status && (
          <p
            className={`absolute right-0 top-0 rounded-bl-xl px-3 py-1 text-center font-medium capitalize text-plaster ${status === "confirmed-tour" ? "bg-green-500" : "bg-primary-500"} `}
          >
            {status?.replace("-tour", "")}
          </p>
        )}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="line-clamp-2 text-base font-semibold">{title}</h3>
          <p className="mb-2 mt-1 line-clamp-3 text-sm text-charcoal">
            {type === "tours"
              ? strippedContent?.slice(0, 90) + "..."
              : strippedContent?.slice(0, 200) + "..."}
          </p>
          {type === "tours" && (
            <>
              <div className="mt-4 flex flex-row justify-between">
                <div>
                  <h6 className="text-sm font-medium">{start_date}</h6>
                  <p className="text-sm text-charcoal">Start Date</p>
                </div>
                <div>
                  <h6 className="text-sm font-medium">{price}</h6>
                  <p className="text-sm text-charcoal">Price</p>
                </div>
              </div>
              <div className="my-4 flex flex-row justify-between">
                <div>
                  <h6 className="text-sm font-medium">{end_date}</h6>
                  <p className="text-sm text-charcoal">End Date</p>
                </div>
                <div>
                  <div className="flex flex-row justify-between gap-5">
                    <div className="flex flex-row gap-1">
                      <Image
                        src={crescentVector}
                        alt="crescent.png"
                        height={10}
                        width={10}
                      />
                      <h6 className="text-sm font-medium">
                        {duration?.nights?.map((value) => value)}
                      </h6>
                    </div>
                    <div className="flex flex-row gap-1">
                      <Image
                        src={sunVector}
                        alt="sun.png"
                        height={10}
                        width={10}
                      />
                      <h6 className="text-sm font-medium">
                        {duration?.days?.map((value) => value)}
                      </h6>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal">Duration</p>
                </div>
              </div>
            </>
          )}
          <Button
            href={
              pathname === "/north-korea-tours/tour-extensions"
                ? `/extension/${slug}`
                : `/tour/${slug}`
            }
            styles="ml-auto mt-auto !px-4 py-1.5 !text-sm !text-white"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};
export default BookingCards;
