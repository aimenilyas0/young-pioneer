import React from "react";
import { Container, Divider, FeaturedTourSlider } from "@/app/components";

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
  name: string;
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

const FeaturedTours = ({
  toursData,
  name,
  extendedTours,
  setExtendedTours,
  extensions,
}: HomeFeaturedToursProps) => {
  return (
    <section className={`${name === "upcoming tours" ? "bg-white pb-10" : ""}`}>
      <Divider space="pt-20" />
      <Container>
        <div>
          <h2 className="mb-10 text-2xl uppercase xs:text-3xl">{name}</h2>
          <FeaturedTourSlider
            extensions={extensions}
            name={name}
            extendedTours={extendedTours}
            setExtendedTours={setExtendedTours}
            toursData={toursData}
          />
        </div>
      </Container>
    </section>
  );
};

export default FeaturedTours;
