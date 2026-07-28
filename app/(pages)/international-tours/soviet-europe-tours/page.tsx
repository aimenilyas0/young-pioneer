import React from "react";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import { Container } from "@/app/components";
import BookingCards from "@/app/components/molecules/BookingCards/BookingCards";

import { getDataWithNoCache } from "@/app/api/getDataWithNoCache";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/international-tour-region/soviet-europe-tours`,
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

export default async function SovietEuropeTours() {
  const tour = await getDataWithNoCache(
    `${process.env.NEXT_PUBLIC_YPT_URL}/international-tour-region/soviet-europe-tours`,
  );
  const pageContent = DOMPurify.sanitize(tour.page_content as string);
  const title = DOMPurify.sanitize(tour.page_title as string);
  const sectionTitle = DOMPurify.sanitize(tour.section_2_title as string);
  const sectionContent = DOMPurify.sanitize(tour.section_2_content as string);

  return (
    <div>
      <Container>
        {tour ? (
          <>
            <div className="tours-container flex flex-col gap-y-3 pb-28 lg:pr-4 xl:p-0">
              <h1 className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl">
                {title}
              </h1>
              <div className="tours-content-container group-tours-content flex flex-col gap-y-3 text-slate-500">
                {parse(pageContent)}
              </div>
            </div>
            {sectionContent && sectionTitle && (
              <div className="lg:pr-4 xl:p-0">
                <h2 className="sm:text-2xl-2 py-3 text-2xl font-semibold uppercase text-neutral-900">
                  {sectionTitle}
                </h2>
                <div className="tours-content-container group-tours-content mb-12 flex flex-col gap-y-3 text-slate-500">
                  {parse(sectionContent)}
                </div>
              </div>
            )}
            {/* <div className="flex flex-col flex-wrap justify-center sm:flex-row sm:justify-between"> */}
            <div className="grid justify-center gap-5 py-20 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {tour?.tours.map((data: any) => (
                <BookingCards
                  key={data.id}
                  id={data.id}
                  title={data.title}
                  start_date={data.start_date}
                  end_date={data.end_date}
                  header_image={data.header_image}
                  duration={data.duration}
                  permalink={data.permalink}
                  publish_date={data.publish_date}
                  price={data.price}
                  content={data.content}
                  type="tours"
                  slug={data.slug}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="py-96 text-center font-bold text-rose-500">
            Loading...
          </p>
        )}
      </Container>
    </div>
  );
}
