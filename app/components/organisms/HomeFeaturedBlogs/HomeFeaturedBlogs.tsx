import React from "react";
import Image from "next/image";
import { Button, BlogAuthorAndDate } from "../..";

type FeaturedBlogsImageProps = {
  blog: {
    post_id: number;
    post_title: string;
    post_categories: string | string[];
    post_slug: string;
    post_permalink: string;
    post_author: string;
    post_content: string;
    post_date: string;
    post_thumbnail: string;
    post_image?: string;
    publish_date?: string;
  };
  index: number;
};

const HomeFeaturedBlogs = ({ blog, index }: FeaturedBlogsImageProps) => {
  return (
    <div className="relative h-[420px] overflow-hidden text-start text-white transition-all after:absolute after:inset-0 after:z-10 after:h-full after:w-full after:rounded-xl after:bg-gradient-to-b after:from-[#3A0D0E] after:to-transparent after:opacity-50 after:content-[''] lg:max-w-[400px]">
      {/* <div className="h-[420px] max-w-[400px] place-content-center"> */}
      <Image
        src={blog.post_thumbnail.replace(".local", ".com")}
        width={1000}
        height={1000}
        alt="Group Pose Photo.png"
        className="h-full w-full rounded-xl object-cover"
      />
      {/* </div> */}
      <div className="absolute inset-0 z-20 flex flex-col justify-start p-5">
        <h2 className="mb-2 line-clamp-2 text-2xl font-semibold leading-tight">
          {blog.post_title}
        </h2>
        <BlogAuthorAndDate author={blog.post_author} date={blog.post_date} />
        <Button href={`/${blog.post_slug}`} styles="mt-auto self-end">
          Read More
        </Button>
      </div>
    </div>
  );
};

export default HomeFeaturedBlogs;
