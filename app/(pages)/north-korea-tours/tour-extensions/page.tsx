import React from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import getStaticHTMLText from "@/app/api/getStaticHTMLText";

import ExtensionsHeroSection from "@/app/components/templates/ExtensionsHeroSection/ExtensionsHeroSection";
import { Container } from "@/app/components";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/extenssions-by-region/north-korea`,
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

const Extensions = async () => {
  const content = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/extenssions-by-region/north-korea`,
  );
  const pageContent = DOMPurify.sanitize(content.page_content as string);

  return (
    <div className="max-h-max w-full bg-zinc-100">
      <Container>
        {content && (
          <div className="tours-container flex flex-col gap-y-3 pb-28">
            <Image
              src={content.page_header_image}
              alt="human"
              width={1000}
              height={1000}
              className="h-full w-full object-contain"
            />
            <h1 className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl">
              {content.page_title}
            </h1>
            <div className="tours-content-container flex flex-col gap-y-3">
              {parse(pageContent)}
            </div>
            <ExtensionsHeroSection extensions={content.extensions} />
          </div>
        )}
      </Container>
    </div>
  );
};

export default Extensions;
