import React from "react";

import getStaticHTMLText from "@/app/api/getStaticHTMLText";
import { getDataWithNoCache } from "@/app/api/getDataWithNoCache";

import HeroSection from "@/app/components/templates/InternationalTours/HeroSection";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/mass-game-tours`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Secret": `${process.env.NEXT_PUBLIC_YPT_SECRET_KEY}`,
      },
      cache: "no-store",
    },
  ).then((res) => res.json());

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

const MassGames = async () => {
  const introduction = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/page/mass-games`,
  );
  const tour = await getDataWithNoCache(
    `${process.env.NEXT_PUBLIC_YPT_URL}/mass-game-tours`,
  );

  return (
    <div className="max-h-max w-full bg-zinc-100">
      {introduction && tour ? (
        <HeroSection
          name="mass games"
          tour={tour}
          content={introduction.content}
        />
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
};

export default MassGames;
