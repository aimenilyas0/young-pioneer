import React from "react";
import Image from "next/image";
import { Button, BlogAuthorAndDate } from "@/app/components";

type FeaturedBlogsImageProps = {
  blog: {
    post_id: number;
    post_title: string;
    post_categories: string[];
    post_slug: string;
    post_permalink: string;
    post_author: string;
    post_content: string;
    post_date: string;
    post_thumbnail: string;
  };
};

const FeaturedBlogCard = ({ blog }: FeaturedBlogsImageProps) => {
  return (
    <div
      className="relative h-[420px] max-w-[400px] overflow-hidden text-start text-white transition-all after:absolute after:inset-0 after:z-10 after:h-full after:w-full after:rounded-xl after:bg-gradient-to-b after:from-[#3A0D0E] after:to-transparent after:opacity-50 after:content-['']"
      key={blog.post_id}
    >
      <Image
        src={blog.post_thumbnail}
        width={180}
        height={288}
        alt={blog.post_title}
        className="h-full w-full rounded-xl bg-center bg-no-repeat"
        objectFit="cover"
      />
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

export default FeaturedBlogCard;
