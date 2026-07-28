"use client";

import React, { useState } from "react";

import HeroSection from "../InternationalTours/HeroSection";
import FAQs from "../InternationalTours/FAQs";
import Gallery from "../InternationalTours/Gallery";
import FeaturedBlogs from "../FeaturedBlogs/FeaturedBlogs";
import WhyYPTText from "../../molecules/InternationalTours/WhyYPTText";

type NorthKoreaToursPageProps = {
  content: string;
  tour: {
    current_year: number;
    next_year: number;
    regions: {
      id: number;
      name: string;
      slug: string;
      countries: {
        id: number;
        name: string;
        slug: string;
      }[];
    }[];
    tours: {
      id: number;
      month: string;
      title: string;
      status: string;
      slug: string;
      start_date: string;
      end_date: string;
      header_image: string;
      duration: {
        nights: [];
        days: [];
      };
      permalink: string;
      publish_date: string;
      price: string;
      content: string;
    }[];
  };
  blogs: {
    post_id: number;
    post_title: string;
    post_categories: string[];
    post_slug: string;
    post_permalink: string;
    post_author: string;
    post_content: string;
    post_date: string;
    post_thumbnail: string;
  }[];
  getAPIData: (year: number, region: string) => Promise<any>;
  tabs: {
    tab_title: string;
    heading_image: string;
    tab_content: string;
  }[];
};

const NorthKoreaToursPage = ({
  tour,
  content,
  blogs,
  tabs,
  getAPIData,
}: NorthKoreaToursPageProps) => {
  const [filter, setFilter] = useState(false);
  return (
    <div
      className={
        filter ? "w-full bg-zinc-100 bg-opacity-50" : "w-full bg-zinc-100"
      }
    >
      <HeroSection
        name="north korea tours"
        tour={tour}
        filter={filter}
        setFilter={setFilter}
        content={content}
        blogs={blogs}
        getAPIData={getAPIData}
      />
      {blogs && <FeaturedBlogs blogs={blogs} />}
      <section>
        <div className="pt-24" />
        {tabs && <WhyYPTText tabs={tabs} />}
      </section>
      <FAQs />
      {/* <Gallery /> */}
    </div>
  );
};

export default NorthKoreaToursPage;
