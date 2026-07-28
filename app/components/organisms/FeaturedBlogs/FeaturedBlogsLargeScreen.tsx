import React from "react";
import Image from "next/image";
import Link from "next/link";

import DateAndAuthor from "../../molecules/ListOfBlogsCard/DateAndAuthor";

type blogsType = {
  post_id: number;
  post_title: string;
  post_slug: string;
  post_permalink: string;
  post_date: string;
  post_categories: string[];
  post_author: string;
  post_thumbnail: string;
  post_content: string;
};

type FeaturedBlogsLargeScreenProps = {
  blogs: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_permalink: string;
    post_date: string;
    post_categories: string[];
    post_author: string;
    post_thumbnail: string;
    post_content: string;
  }[];
};

const FeaturedBlogsLargeScreen = ({ blogs }: FeaturedBlogsLargeScreenProps) => {
  const firstTwoBlogs = blogs?.slice(0, 2);

  return (
    <div className="hidden lg:block">
      <div className="flex flex-col">
        {firstTwoBlogs?.map((blog: blogsType, index: number) => (
          <div className="flex flex-col" key={index}>
            <div className="flex flex-row">
              <div className="mb-5 flex flex-row">
                <Image
                  src="https://www.youngpioneertours.com/wp-content/uploads/2024/02/photo_2024-02-14_15-13-40.jpg"
                  width={320}
                  height={240}
                  alt="Blogs Picture.png"
                  className="max-h-max w-80 rounded-[10px] bg-center bg-no-repeat"
                  objectFit="cover"
                />
                <div className="max-h-max w-80 rounded-[10px] bg-white px-5 py-5">
                  <h2 className="text-[19px] text-neutral-900">
                    {blog.post_title}
                  </h2>
                  <DateAndAuthor
                    date={blog.post_date}
                    author={blog.post_author}
                  />
                  <div className="mt-1 flex">
                    {blog.post_categories?.map((category, catIndex) => (
                      <div
                        key={catIndex}
                        className="mr-2 w-16 bg-[#EFDCC4] px-1 py-1 text-center text-[8px] text-neutral-900"
                      >
                        {category}
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-[10px] text-neutral-500">
                    {blog.post_content.slice(0, 80) + "..."}
                  </p>
                  <Link href={`blogs/${blog.post_slug}`}>
                    <div className="ml-48 flex w-24 items-center justify-center gap-2.5 rounded-[50px] bg-rose-500 px-1 py-1">
                      <button className="text-center font-['Poppins'] text-sm font-semibold leading-[25px] text-red-200">
                        Read More
                      </button>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedBlogsLargeScreen;
