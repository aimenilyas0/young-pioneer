"use client";

import React from "react";
import { ToastContainer } from "react-toastify";

import BlogsInputSearch from "../../molecules/SearchAndSubscription/BlogsInputSearch";
import BlogsEmailSubscription from "../../molecules/SearchAndSubscription/BlogsEmailSubscription";

type BlogsHeroSectionProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  setBlogs?: React.Dispatch<
    React.SetStateAction<
      {
        post_id: number;
        post_title: string;
        post_author: string;
        post_slug: string;
        post_date: string;
        post_categories: string | string[];
        post_thumbnail: string;
        post_permalink: string;
        post_content: string;
      }[]
    >
  >;
  currentPage: number;
  blogsPerPage: number;
  setIsSearched: React.Dispatch<React.SetStateAction<boolean>>;
  singlePageBlog?: boolean;
  setTotalblogs?: React.Dispatch<React.SetStateAction<number>>;
  totalBlogs?: number;
  setSinglePageBlog?: React.Dispatch<React.SetStateAction<boolean>>;
};

const SearchAndSubscription = ({
  search,
  setSearch,
  email,
  setBlogs,
  setEmail,
  currentPage,
  blogsPerPage,
  setIsSearched,
  singlePageBlog,
  setTotalblogs,
  totalBlogs,
  setSinglePageBlog,
}: BlogsHeroSectionProps) => {
  return (
    <div className="pb-20">
      <ToastContainer />
      <BlogsInputSearch
        setBlogs={setBlogs}
        search={search}
        setSearch={setSearch}
        currentPage={currentPage}
        blogsPerPage={blogsPerPage}
        setIsSearched={setIsSearched}
        singlePageBlog={singlePageBlog}
        setTotalblogs={setTotalblogs}
        totalBlogs={totalBlogs}
      />
      <BlogsEmailSubscription
        text=" Subscribe to our blog"
        email={email}
        setEmail={setEmail}
        styles="lg:max-w-[400px]"
        buttonStyles="!py-1.5 !bottom-0.5"
      />
    </div>
  );
};

export default SearchAndSubscription;
