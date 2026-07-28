import React from "react";
import Image from "next/image";
import { Button, DateAndAuthor } from "@/app/components";

type blogsType = {
  post_id: number;
  post_title: string;
  post_slug: string;
  post_permalink: string;
  post_date: string;
  post_author: string;
  post_thumbnail: string;
  post_content: string;
  post_categories: string[];
};

type FeaturedBlogsDesktopProps = {
  blogs: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_permalink: string;
    post_date: string;
    post_author: string;
    post_thumbnail: string;
    post_content: string;
    post_categories: string[];
  }[];
};

const FeaturedBlogsDesktop = ({ blogs }: FeaturedBlogsDesktopProps) => {
  const firstTwoBlogs = blogs?.slice(0, 2);
  const thirdBlog = blogs?.[2];

  return (
    <div className="hidden flex-col justify-between gap-2.5 md:last:gap-6 sm:flex md:flex-row">
      <div className="flex flex-col gap-2.5 md:w-[68%] md:max-w-[830px]">
        {firstTwoBlogs?.map((blog: blogsType, index: number) => (
          <div key={index} className="flex min-h-[230px] w-full flex-row rounded-xl bg-white">
            <div className="flex w-full max-w-[400px] overflow-hidden">
              <Image
                src={blog.post_thumbnail}
                width={400}
                height={240}
                alt="Blogs Picture.png"
                className="overflow-hidden rounded-lg bg-center bg-no-repeat"
                objectFit="cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-5 px-5 py-5">
              <div>
                <h2 className="line-clamp-1 text-xl font-medium text-bold-black">
                  {blog.post_title.slice(0, 52) + "..."}
                </h2>
                <DateAndAuthor
                  date={blog.post_date}
                  author={blog.post_author}
                />
                <div className="mt-2 flex space-x-3">
                  {blog.post_categories?.map(
                    (category, catIndex) =>
                      category !== "Featured" && (
                        <span
                          key={catIndex}
                          className="text-black-bold rounded-md bg-plaster px-4 py-1 text-center text-sm leading-snug"
                        >
                          {category}
                        </span>
                      ),
                  )}
                </div>
                <p className="mt-2 text-sm text-charcoal">
                  {blog.post_content.slice(0, 180) + "..."}
                </p>
              </div>
              <Button
                href={`/${blog.post_slug}`}
                styles="ml-auto sm:px-3.5 sm:py-1.5 sm:!text-base"
              >
                Read More
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-row rounded-lg bg-white md:w-[32%] md:flex-col">
        <div className="flex min-h-[250px] w-full overflow-hidden">
          <Image
            src={thirdBlog.post_thumbnail}
            width={400}
            height={400}
            alt="Blogs Picture"
            className="h-full w-full overflow-hidden rounded-lg bg-center bg-no-repeat"
            objectFit="cover"
          />
        </div>
        <div className="flex h-full flex-col justify-between gap-5 rounded-lg px-5 py-5">
          <div>
            <h2 className="line-clamp-1 text-xl font-medium text-bold-black">
              {thirdBlog?.post_title.slice(0, 52) + "..."}
            </h2>
            <DateAndAuthor
              date={thirdBlog?.post_date}
              author={thirdBlog?.post_author}
            />
            <div className="mt-2 flex space-x-3">
              {thirdBlog?.post_categories?.map(
                (category, catIndex) =>
                  category !== "Featured" && (
                    <span
                      key={catIndex}
                      className="text-black-bold rounded-md bg-plaster px-4 py-1 text-center text-sm leading-snug"
                    >
                      {category}
                    </span>
                  ),
              )}
            </div>
            <p className="mt-2 text-sm text-charcoal">
              {thirdBlog?.post_content.slice(0, 100) + "..."}
            </p>
          </div>
          <Button
            href={`blogs/${thirdBlog?.post_slug}`}
            styles="ml-auto sm:px-3.5 sm:py-1.5 sm:!text-base"
          >
            Read More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedBlogsDesktop;
