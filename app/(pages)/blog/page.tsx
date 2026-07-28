import React from "react";
import HeroSection from "../../components/templates/BlogsHero/HeroSection";

import { getData } from "@/app/api/ServerSide";

export async function generateMetadata() {
  const data = await fetch(`${process.env.NEXT_PUBLIC_YPT_URL}/content/blogs`, {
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

async function getAPIData(
  currentPage: string,
  postsPerPage: string,
  filter: string,
) {
  "use server";
  try {
    const data = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/blog/${currentPage}/${postsPerPage}/${filter}`,
    );
    const featuredPosts = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/featured-posts`,
    );
    const mostRead = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/popular-posts`,
    );
    const recentBlogs = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/recent-posts`,
    );
    return { data, featuredPosts, mostRead, recentBlogs };
  } catch (error) {
    console.error("Error fetching API data:", error);
    return { data: null, featuredPosts: [], mostRead: [], recentBlogs: [] };
  }
}

export default async function Page() {
  const { data, featuredPosts, mostRead, recentBlogs } = await getAPIData(
    "1",
    "5",
    "all",
  );
  return (
    <div className="w-full bg-zinc-100">
      {data && featuredPosts && mostRead && recentBlogs ? (
        <HeroSection
          data={data}
          getAPIData={getAPIData}
          featuredPosts={featuredPosts}
          mostRead={mostRead}
          recentBlogs={recentBlogs}
        />
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
}
