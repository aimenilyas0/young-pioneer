"use client";
import React, { useState } from "react";
import HeroSection from "../../../components/templates/InternationalTours/HeroSection";
import FAQs from "../../../components/templates/InternationalTours/FAQs";
import Gallery from "../../../components/templates/InternationalTours/Gallery";
import { FeaturedBlogs, Container, Divider } from "../..";
import WhyYPTText from "../../molecules/InternationalTours/WhyYPTText";

type InternationalToursPageProps = {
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
  content: string;
  tour: {
    current_year: number;
    next_year: number;
    regions: {
      id: number;
      name: string;
      slug: string;
      countries: [];
    }[];
    tours: {
      id: number;
      month: string;
      title: string;
      status: string;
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
      slug: string;
    }[];
  };
  tabs: {
    tab_title: string;
    heading_image: string;
    tab_content: string;
  }[];
  getAPIData: (year: number, region: string, month: string) => Promise<any>;
};

export default function InternationalToursPage({
  tour,
  content,
  blogs,
  getAPIData,
  tabs,
}: InternationalToursPageProps) {
  const [filter, setFilter] = useState(false);

  return (
    <div
      className={
        filter ? "w-full bg-zinc-100 bg-opacity-50" : "w-full bg-zinc-100"
      }
    >
      <HeroSection
        tour={tour}
        filter={filter}
        setFilter={setFilter}
        content={content}
        name="international tours"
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
}
