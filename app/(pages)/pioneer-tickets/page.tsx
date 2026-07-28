import React from "react";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import MoreWeOffer from "@/app/components/molecules/MoreWeOffer/MoreWeOffer";

import getStaticHTMLText from "@/app/api/getStaticHTMLText";
import { getData } from "@/app/api/ServerSide";

import { Container, Divider, PioneerTicketsTabs } from "@/app/components";

import projectSVG from "../../../public/images/haze-hand-holding-a-ticket 1.png";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/pioneer-tickets`,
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

export default async function PioneerTickets() {
  const content = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/page/pioneer-tickets`,
  );
  const pageContent = DOMPurify.sanitize(content.content as string);

  const tabs = await getData(
    `${process.env.NEXT_PUBLIC_YPT_URL}/pioneer-tickets-tabs`,
  );

  return (
    <div className="max-h-max w-full bg-zinc-100">
      {content && pageContent && tabs ? (
        <>
          <Container>
            <div className="items-between mb-25.5 mt-2 flex flex-col-reverse gap-y-9 lg:mb-29 lg:flex-row-reverse lg:gap-x-6">
              <div className="lg:w-[30%] lg:pr-4">
                <MoreWeOffer image={projectSVG} />
              </div>
              <div className="flex flex-col gap-y-3.5 pr-4 lg:w-[70%]">
                <h1 className="text-2.5xl font-medium uppercase leading-10 xs:text-3xl">
                  Pioneer Tickets
                </h1>
                {pageContent && (
                  <div className="pioneer-service-container flex flex-col gap-y-3">
                    {parse(pageContent)}
                  </div>
                )}
                {tabs && <PioneerTicketsTabs tabsData={tabs?.tabs} />}
              </div>
            </div>
          </Container>
          <Divider space="pb-10" />
        </>
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
}
