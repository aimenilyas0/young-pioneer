import React from "react";
import Image from "next/image";
import parse from "html-react-parser";
import DOMPurify from "isomorphic-dompurify";

import { Container, Divider } from "@/app/components";
import WhyYPTText from "@/app/components/molecules/InternationalTours/WhyYPTText";

import AboutHeroImg from "../../../public/images/about-hero.png";
import getStaticHTML from "@/app/api/getStaticHTML";
import getStaticHTMLText from "@/app/api/getStaticHTMLText";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/about-ypt`,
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

export default async function About() {
  const content = await getStaticHTML(
    `${process.env.NEXT_PUBLIC_YPT_URL}/about-us`,
  );
  const tabs = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/about-ypt`,
  );

  const cleanHTML = DOMPurify.sanitize(content as string);
  console.log("🚀 ~ About ~ tabs:", tabs);

  return (
    <div className="max-h-max w-full bg-zinc-100">
      {content ? (
        <>
          <Divider space="pt-10" />
          <Container>
            <div className="flex flex-col md:flex-row md:gap-10 lg:gap-10">
              <div className="about">
                <div className="about-content">{parse(cleanHTML)}</div>
              </div>
              <div className="hidden w-1/2 self-baseline md:block lg:w-2/5">
                <Image
                  src={AboutHeroImg}
                  alt="human"
                  width={1000}
                  height={1000}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            {tabs.tabs.length >= 1 && <WhyYPTText tabs={tabs?.tabs} />}
            <Divider space="py-14" />
          </Container>
        </>
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
}
