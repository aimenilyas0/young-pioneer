import React from "react";
import Link from "next/link";
import Image from "next/image";

import clockVector from "../../../../public/images/ClockVector.svg";
import calendarVector from "../../../../public/images/CalendarVector.svg";

type FeaturedTourCardProps = {
  tourData: {
    tour_id: number;
    tour_title: string;
    tour_start_date?: string;
    tour_end_date?: string;
    tour_slug: string;
    tour_header_image: string;
    // tour_duration?: string;
    tour_duration?: {
      nights: string[];
      days: string[];
    };
    tour_content: string;
    tour_permalink: string;
    tour_status: string;
    tour_price: string;
  };
};

const FeaturedTourCard = (props: FeaturedTourCardProps) => {
  const { tourData } = props;

  return (
    <div className="text-left">
      <Link href={`/tour/${tourData.tour_slug}`}>
        <div className="relative flex h-[300px] max-w-[260px]">
          <Image
            src={tourData.tour_header_image}
            width={1000}
            height={1000}
            alt={tourData.tour_title}
            objectFit="cover"
            className="w-full min-w-[260px] rounded-xl object-cover"
          />
          {tourData.tour_status && (
            <p
              className={`absolute right-0 top-0 rounded-bl-xl bg-green-500 px-3 py-1 text-center font-medium capitalize  text-plaster`}
            >
              {tourData.tour_status.replace("-", " ")}
            </p>
          )}
          {tourData.tour_price && (
            <p
              className={`absolute bottom-2 right-2 rounded-xl bg-primary-500 px-3 py-1 text-center font-medium capitalize  text-plaster`}
            >
              {tourData.tour_price}
            </p>
          )}
        </div>
      </Link>
      <div className="mt-3.5 space-y-1 text-base text-charcoal">
        <Link href={`/tour/${tourData.tour_slug}`}>
          <h4 className="line-clamp-1 text-lg leading-tight text-neutral-800">
            {tourData.tour_title.slice(0, 25)}...
          </h4>
        </Link>
        {tourData.tour_duration && (
          <>
            <div className="flex flex-row items-center">
              <Image
                src={clockVector}
                alt="Clock"
                className="mr-1.5 h-4 w-4"
                height={16}
                width={16}
              />
              <p>{tourData.tour_start_date}</p>
            </div>
            <div className="flex flex-row items-center">
              <Image
                src={calendarVector}
                alt="Calendar"
                className="mr-1.5 h-4 w-4"
                height={16}
                width={16}
              />
              {tourData.tour_duration.nights?.length >= 1 && (
                <p>{tourData.tour_duration.nights[0]} Nights, </p>
              )}
              {tourData.tour_duration.days?.length >= 1 && (
                <p>{tourData.tour_duration.days[0]} Days</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FeaturedTourCard;
