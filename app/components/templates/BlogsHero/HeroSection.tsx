"use client";

import React, { useContext, useState } from "react";

import SuggestedBlogs from "@/app/components/organisms/SuggestedBlog/SuggestedBlogs";
import Container from "../Container/Container";
import LowerHeroSection from "./LowerHeroSection";
import SearchAndSubscription from "@/app/components/organisms/SearchAndSubscription/SearchAndSubscription";
import MyContext from "@/app/context/context";

type HeroSectionProps = {
  getAPIData: (
    currentPage: string,
    postsPerPage: string,
    filter: string,
  ) => Promise<any>;
  data: {
    categories: {
      category_id: number;
      category_name: string;
      category_slug: string;
    }[];
    posts: {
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
    pagination: {
      total_pages: number;
      current_page: number;
      total_posts: number;
    };
  };
  featuredPosts: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_categories: string | string[];
    post_permalink: string;
    post_date: string;
    post_author: string;
    post_thumbnail: string;
    post_content: string;
  }[];
  mostRead: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_categories: string | string[];
    post_permalink: string;
    post_date: string;
    post_author: string;
    post_thumbnail: string;
    post_content: string;
  }[];
  recentBlogs: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_categories: string | string[];
    post_permalink: string;
    post_date: string;
    post_author: string;
    post_thumbnail: string;
    post_content: string;
    post_excerpt: string;
  }[];
};

const HeroSection = ({
  data,
  getAPIData,
  featuredPosts,
  mostRead,
  recentBlogs,
}: HeroSectionProps) => {
  const { search, setSearch, totalBlogs, setTotalblogs, blogs, setBlogs } =
    useContext(MyContext);

  const [email, setEmail] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [blogsPerPage, setBlogsPerPage] = useState(5);
  const [isSearched, setIsSearched] = useState(false);

  return (
    <section>
      <Container>
        <div className="items-center justify-center transition-all lg:flex lg:flex-row-reverse lg:items-start">
          <div className="lg:max-w-[33%]">
            <SearchAndSubscription
              search={search}
              setSearch={setSearch}
              email={email}
              setEmail={setEmail}
              setBlogs={setBlogs}
              currentPage={currentPage}
              blogsPerPage={blogsPerPage}
              setIsSearched={setIsSearched}
              setTotalblogs={setTotalblogs}
              totalBlogs={totalBlogs}
            />
            <SuggestedBlogs posts={recentBlogs} type="Recent Blogs" />
            <SuggestedBlogs posts={mostRead} type="Most Read" />
            <SuggestedBlogs posts={featuredPosts} type="Featured Blogs" />
          </div>
          <LowerHeroSection
            data={data}
            getAPIData={getAPIData}
            blogs={blogs}
            setBlogs={setBlogs}
            currentPage={currentPage}
            blogsPerPage={blogsPerPage}
            setBlogsPerPage={setBlogsPerPage}
            setCurrentPage={setCurrentPage}
            isSearched={isSearched}
            search={search}
            setTotalblogs={setTotalblogs}
            totalBlogs={totalBlogs}
          />
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
