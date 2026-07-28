"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import BlogAuthorAndDate from "../BlogAuthorAndDate/BlogAuthorAndDate";
import FilterBlogsDiv from "../BlogCategories/FilterBlogsDiv";
import { Button } from "../..";

type InitialBlogProps = {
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
  }[];
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  selectedFilter: string;
  categories: {
    category_id: number;
    category_name: string;
    category_slug: string;
  }[];
};

const InitialBlog = ({
  blog,
  selectedFilter,
  setSelectedFilter,
  categories,
}: InitialBlogProps) => {
  const [numWords, setNumWords] = useState(150);

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      const baseWords = 150;

      if (screenWidth <= 670) {
        const calculatedWords = Math.max(
          baseWords,
          Math.floor((screenWidth - 400) / 100) * 300,
        );
        setNumWords(calculatedWords);
      } else {
        setNumWords(800);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <div className="relative max-h-[510px] overflow-hidden">
        <Image
          src={blog[0]?.post_thumbnail.replace(".local", ".com")}
          width={1000}
          height={1000}
          className="w-full rounded-[10px] object-cover"
          alt="Blog's picture"
        />
        <div className="absolute bottom-2 left-3 top-2 flex flex-col gap-y-1.5 px-3 text-white xs:pb-2 xs:pt-5 sm:py-7">
          <h2 className="line-clamp-1 text-[12px] font-bold xs:text-[14px] sm:text-[16px]">
            {parse(blog[0]?.post_title)}
          </h2>
          <BlogAuthorAndDate
            author={blog[0]?.post_author}
            date={blog[0]?.post_date}
          />
          <p className="line-clamp-[2]  text-[10px] xs:line-clamp-[4] xs:text-xs">
            {parse(blog[0]?.post_content)}
          </p>

          <Button href={`/${blog[0]?.post_slug}`} styles="ml-auto mt-auto">
            Read More
          </Button>
        </div>
      </div>
      <div className="md:mt-5">
        <FilterBlogsDiv
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
          categories={categories}
        />
      </div>
    </div>
  );
};

export default InitialBlog;
