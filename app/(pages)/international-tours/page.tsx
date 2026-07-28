import React from "react";
import DOMPurify from "isomorphic-dompurify";

import InternationalToursPage from "@/app/components/templates/InternationalToursPage/InternationalToursPage";

import { getData } from "@/app/api/ServerSide";
import getStaticHTMLText from "@/app/api/getStaticHTMLText";

async function getAPIData(year?: number, region?: string, month?: string) {
  "use server";

  if (year && region && month) {
    const tour = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/tours/${year}/${region}/${month}`,
    );
    return tour;
  } else if (year && region) {
    const tour = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/tours/${year}/${region}`,
    );
    return tour;
  } else if (year && region === "all") {
    const tour = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/tours/${year}/all`,
    );
    return tour;
  } else {
    const tour = await getData(`${process.env.NEXT_PUBLIC_YPT_URL}/tours`);
    return tour;
  }
}

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/international-tours`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Secret": `${process.env.NEXT_PUBLIC_YPT_SECRET_KEY}`,
      },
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

export default async function InternationalTours() {
  const blogs = await getData(
    `${process.env.NEXT_PUBLIC_YPT_URL}/featured-posts`,
  );
  const content = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/page/international-tours`,
  );
  const tabs = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/international-tours`,
  );

  const cleanHTML = DOMPurify.sanitize(content.content);
  const tour = await getAPIData();

  return (
    <div>
      {tabs && content && tour ? (
        <InternationalToursPage
          tour={tour}
          content={cleanHTML}
          blogs={blogs}
          getAPIData={getAPIData}
          tabs={tabs?.tabs}
        />
      ) : (
        <p className="w-full bg-zinc-100 py-96 text-center font-bold text-rose-500">
          Loading...
        </p>
      )}
    </div>
  );
}
