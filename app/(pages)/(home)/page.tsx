import React from "react";

import {
  AboutUs,
  AsSeenIn,
  FeaturedBlogs,
  FeaturedTours,
  HomeHero,
  HomeYPTDestinations,
} from "@/app/components";
import MailingList from "@/app/components/molecules/MailingList/MailingList";

import { getData } from "@/app/api/ServerSide";

async function getAPIData() {
  try {
    const slider = await getData(`${process.env.NEXT_PUBLIC_YPT_URL}/slider`);
    const whoWeAre = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/who-are-we`,
    );
    const featuredTours = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/upcoming-tours`,
    );
    const featuredBlogs = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/featured-posts`,
    );
    const logos = await getData(`${process.env.NEXT_PUBLIC_YPT_URL}/seen-on`);
    const destinations = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/destinations`,
    );
    const worldMap = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/worldmap`,
    );
    const tour = await getData(`${process.env.NEXT_PUBLIC_YPT_URL}/tours`);

    return {
      slider,
      featuredTours,
      featuredBlogs,
      logos,
      destinations,
      tour,
      worldMap,
      whoWeAre,
    };
  } catch (error) {
    console.error("Error fetching API data:", error);
    return {
      slider: [],
      featuredTours: [],
      featuredBlogs: [],
      tour: [],
      worldMap: [],
      whoWeAre: [],
    };
  }
}

export async function generateMetadata() {
  const data = await fetch(`${process.env.NEXT_PUBLIC_YPT_URL}/slider`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Secret": `${process.env.NEXT_PUBLIC_YPT_SECRET_KEY}`,
    },
  }).then((res) => res.json());

  return {
    openGraph: {
      // title: data && data?.seo_data[0]["twitter:card"],
      description: data && data?.seo_data[0]["og:description"],
      // url: data && data?.seo_data[0]["twitter:card"],
      siteName: data && data?.seo_data[0]["og:site_name"],
      updatedTime: data && data?.seo_data[0]["og:updated_time"],
      images: [
        {
          url: data && data?.seo_data[0]["og:image:secure_url"],
          width: data && data?.seo_data[0]["og:image:width"],
          height: data && data?.seo_data[0]["og:image:height"],
          alt: data && data?.seo_data[0]["og:image:alt"],
          type: data && data?.seo_data[0]["og:image:type"],
        },
      ],
      locale: data && data?.seo_data[0]["og:locale"],
      type: "website",
    },
    twitter: {
      card: data && data?.seo_data[0]["twitter:card"],
      title: data && data?.seo_data[0]["twitter:title"],
      description: data && data?.seo_data[0]["twitter:description"],
      images: data && data?.seo_data[0]["twitter:image"],
      label1: data && data?.seo_data[0]["twitter:label1"],
      label2: data && data?.seo_data[0]["twitter:label2"],
      data1: data && data?.seo_data[0]["twitter:data1"],
      data2: data && data?.seo_data[0]["twitter:data2"],
    },
    article: {
      publishedTime: data && data?.seo_data[0]["article:published_time"],
      modifiedTime: data && data?.seo_data[0]["article:modified_time"],
    },
    fb: {
      appId: data && data?.seo_data[0]["fb:app_id"],
    },
  };
}

export default async function Page() {
  const {
    slider,
    featuredTours,
    featuredBlogs,
    logos,
    destinations,
    tour,
    worldMap,
    whoWeAre,
  } = await getAPIData();

  return (
    <div>
      {slider ? (
        <HomeHero sliderImages={slider?.slides} />
      ) : (
        <div className="h-full w-full bg-zinc-100 py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
      {whoWeAre ? (
        <AboutUs whoWeAre={whoWeAre} />
      ) : (
        <div className="bg-skin h-full w-full py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
      {destinations && worldMap && tour ? (
        <HomeYPTDestinations
          tour={tour}
          destinations={destinations}
          worldMap={worldMap}
        />
      ) : (
        <div className="h-full w-full bg-white py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
      {featuredTours ? (
        <>
          <FeaturedTours toursData={featuredTours} name="upcoming tours" />
          <MailingList styles="bg-white" name="home" />
        </>
      ) : (
        <div className="h-full w-full bg-white py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
      {featuredBlogs ? (
        <FeaturedBlogs
          blogs={featuredBlogs}
          paddingTop="pt-16"
          paddingBottom="!pb-10"
          bgColor="bg-[#F3ECE2]"
        />
      ) : (
        <div className="bg-skin h-full w-full py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
      {logos.length >= 1 ? (
        <AsSeenIn logos={logos} />
      ) : (
        <div className="h-full w-full bg-white py-96 text-center font-bold text-rose-500">
          Loading...
        </div>
      )}
    </div>
  );
}
