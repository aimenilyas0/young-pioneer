import React from "react";
import parse from "html-react-parser";

import BookingCards from "@/app/components/molecules/BookingCards/BookingCards";
import { Container } from "@/app/components";

import { getData } from "@/app/api/ServerSide";
import { getDataWithNoCache } from "@/app/api/getDataWithNoCache";

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata({ params, searchParams }: Props) {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/${params.slug}`,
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

async function getAPIData(slug: string) {
  try {
    const tours = await getDataWithNoCache(
      `${process.env.NEXT_PUBLIC_YPT_URL}/${slug}`,
    );
    const content = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/content/${slug}`,
    );
    return { tours, content };
  } catch (err) {
    console.log("error in fetching data", err);
    return { tours: [], content: [] };
  }
}

export default async function UltraBudget(context: any) {
  const { slug } = context.params;

  const { tours, content } = await getAPIData(slug);

  return (
    <Container>
      {tours && content && (
        <div className="pb-20">
          <div>
            <h1 className="py-10 text-2xl uppercase text-bold-black md:text-[30px] lg:text-3xl">
              {content.title}
            </h1>
            <div className="max-w-[1200px] pb-10 text-base text-bold-black">
              {parse(content.content)}
            </div>
          </div>
          <div className="grid justify-center gap-6 sm:grid-cols-2 md:grid-cols-3">
            {tours.map((data: any) => (
              <BookingCards
                key={data.tour_id}
                id={data.tour_id}
                title={data.tour_title}
                month={data.tour_month}
                start_date={data.tour_start_date}
                end_date={data.tour_end_date}
                header_image={data.tour_header_image}
                duration={data.tour_duration}
                permalink={data.tour_permalink}
                publish_date={data.tour_publish_date}
                price={data.tour_price}
                content={data.tour_content}
                status={data.tour_status}
                type="tours"
                slug={data.tour_slug}
              />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
