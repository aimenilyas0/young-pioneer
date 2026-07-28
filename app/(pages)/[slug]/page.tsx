import React from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import { getData } from "@/app/api/ServerSide";

import SinglePageBlog from "@/app/components/templates/SinglePageBlog/SinglePageBlog";
import { Container } from "@/app/components";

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

const DetailedBlog = async (context: any) => {
  const { slug } = context.params;
  let flag = false;

  const data = await getData(
    `${process.env.NEXT_PUBLIC_YPT_URL}/content/${slug}`,
  );

  if (data?.type === "post") {
    flag = true;
  } else if (data?.type === "page") {
    flag = false;
  }

  const title = DOMPurify.sanitize(data.title as string);
  const pageContent = DOMPurify.sanitize(data.content as string);
  const countryContent = DOMPurify.sanitize(data?.country_content as string);
  // const countryContentWithoutTags = countryContent.replace(/<\/?(p|h1)>/g, '');

  const mostRead = await getData(
    `${process.env.NEXT_PUBLIC_YPT_URL}/popular-posts`,
  );

  return (
    <div className="max-h-max w-full bg-zinc-100">
      <Container>
        {flag ? (
          <>
            {mostRead && data && title && pageContent ? (
              <div className="flex flex-col-reverse md:gap-10 lg:flex-row lg:gap-10">
                <div className="w-full max-w-[66%]">
                  <div className="max-w-[832px]">
                    <Image
                      src={data.featured_image.replace(".local", ".com")}
                      alt="Blog.png"
                      width={1000}
                      height={1000}
                      className="object-fit h-full w-full rounded-[10px]"
                    />
                  </div>
                  <h1 className="py-10 text-2xl uppercase text-bold-black md:text-[30px] lg:text-3xl">
                    {title}
                  </h1>
                  {/* <div className="py-10">
                    <DateAndAuthor
                      author={content.post_author}
                      date={content.post_date}
                    />
                  </div> */}
                  <div className="max-w-[1200px] pb-10 text-base text-bold-black">
                    {parse(pageContent)}
                  </div>
                </div>
                <div className="mx-auto w-full lg:mx-0 lg:max-w-[33%]">
                  <SinglePageBlog mostRead={mostRead} />
                </div>
              </div>
            ) : (
              <p className="py-96 text-center text-base font-bold text-rose-500">
                Loading...
              </p>
            )}
          </>
        ) : (
          <div className="flex flex-row gap-10 pb-28 pt-2">
            {pageContent && title && data ? (
              <div className="tours-container flex flex-col gap-y-3">
                {data.featured_image && (
                  <div className="max-w-[832px]">
                    <Image
                      src={data.featured_image.replace(".local", ".com")}
                      alt="Blog.png"
                      width={1000}
                      height={1000}
                      className="object-fit h-full w-full rounded-[10px]"
                    />
                  </div>
                )}
                {countryContent ? (
                  <div className="tours-content-container group-tours-content flex flex-col gap-y-3 text-slate-500">
                    {parse(countryContent)}
                  </div>
                ) : (
                  <div className="tours-container flex flex-col gap-y-3">
                    <h1 className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl">
                      {title}
                    </h1>
                    <div className="tours-content-container group-tours-content flex flex-col gap-y-3 text-slate-500">
                      {parse(pageContent)}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="py-96 text-center text-base font-bold text-rose-500">
                Loading...
              </p>
            )}
          </div>
        )}
      </Container>
    </div>
  );
};

export default DetailedBlog;
