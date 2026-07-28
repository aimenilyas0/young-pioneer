import React from "react";
import Image from "next/image";
import parse from "html-react-parser";

import DateAndAuthor from "./DateAndAuthor";
import { Button } from "../..";

type LargeScreenBlogProps = {
  blog: {
    post_id: number;
    post_title: string;
    post_author: string;
    post_slug: string;
    post_date: string;
    post_categories: string | string[];
    post_thumbnail: string;
    post_permalink: string;
    post_content: string;
  };
};

const LargeScreenBlog = ({ blog }: LargeScreenBlogProps) => {
  return (
    <div className="mt-4 flex flex-row rounded-xl bg-white">
      <div className="max-h-[230px] w-full lg:min-w-[250px] xl:min-w-[400px]">
        <Image
          src={blog.post_thumbnail.replace(".local", ".com")}
          alt="Blogs Picture.png"
          width={400}
          height={400}
          className="h-full w-full rounded-xl object-cover"
        />
      </div>
      <div className="relative h-full px-5 py-5">
        <h2 className="line-clamp-1 text-xl font-medium text-bold-black">
          {parse(blog.post_title)}
        </h2>
        <DateAndAuthor
          date={blog.post_date}
          author={blog.post_author}
          textSize="text-sm"
        />
        <div className="flex flex-row gap-1 py-2">
          {Array.isArray(blog.post_categories) ? (
            blog.post_categories.map(
              (category: string) =>
                category !== "Featured" && (
                  <div
                    key={category}
                    className="max-w-max rounded-md bg-plaster px-4 py-1.5 text-center text-sm font-medium"
                  >
                    {category}
                  </div>
                ),
            )
          ) : (
            <div className="max-w-max rounded-md bg-plaster px-2 py-1 text-center text-sm">
              {blog.post_categories}
            </div>
          )}
        </div>
        <p className="mt-3 line-clamp-2 break-all text-sm text-neutral-500">
          {parse(blog.post_content)}
        </p>
        <Button
          styles="!text-xs-0 !px-2 !py-0 sm:!px-3 sm:!py-2 sm:!text-sm md:!px-3 md:!py-1.5 lg:!px-4 xl:!ml-auto xl:!mt-2 xl:!text-base"
          href={`/${blog?.post_slug}`}
        >
          Read More
        </Button>
      </div>
    </div>
  );
};

export default LargeScreenBlog;
