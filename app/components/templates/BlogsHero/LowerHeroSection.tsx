"use client";

import React, { useCallback, useEffect, useState } from "react";

import ListOfBlogs from "@/app/components/organisms/ListOfBlogs/ListOfBlogs";
import ListOfBlogsMobile from "@/app/components/organisms/ListOfBlogs/ListOfBlogsMobile";

type LowerHeroSectionProps = {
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
  setBlogs: React.Dispatch<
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
  blogs: {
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
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  blogsPerPage: number;
  setBlogsPerPage: React.Dispatch<React.SetStateAction<number>>;
  isSearched: boolean;
  search: string;
  setTotalblogs: React.Dispatch<React.SetStateAction<number>>;
  totalBlogs: number;
};

const LowerHeroSection = ({
  data,
  getAPIData,
  blogs,
  setBlogs,
  currentPage,
  blogsPerPage,
  setBlogsPerPage,
  setCurrentPage,
  isSearched,
  search,
  setTotalblogs,
  totalBlogs,
}: LowerHeroSectionProps) => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const filterBlogs = useCallback(
    async (selectedFilter: string) => {
      setCurrentPage(1);
      const newData = await getAPIData(
        "1",
        blogsPerPage.toString(),
        selectedFilter,
      );
      setBlogs(newData?.data.posts);
      setTotalblogs(newData?.data.pagination?.total_pages);
      setLoading(false);
    },
    [blogsPerPage, getAPIData, setBlogs, setCurrentPage, setTotalblogs],
  );

  useEffect(() => {
    filterBlogs(selectedFilter);
  }, [selectedFilter, filterBlogs]);

  return (
    <>
      {loading ? (
        <div className="mx-auto py-96 text-center font-bold text-red-500">
          Loading...
        </div>
      ) : (
        <>
          <ListOfBlogsMobile
            filteredBlogs={blogs}
            blog={blogs}
            data={data}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalBlogs={totalBlogs}
            blogsPerPage={blogsPerPage}
            setBlogsPerPage={setBlogsPerPage}
            getAPIData={getAPIData}
            setBlogs={setBlogs}
            setTotalblogs={setTotalblogs}
            isSearched={isSearched}
            search={search}
          />
          <ListOfBlogs
            filteredBlogs={blogs}
            blog={blogs}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalBlogs={totalBlogs}
            blogsPerPage={blogsPerPage}
            setBlogsPerPage={setBlogsPerPage}
            getAPIData={getAPIData}
            data={data}
            setBlogs={setBlogs}
            setTotalblogs={setTotalblogs}
            isSearched={isSearched}
            search={search}
          />
        </>
      )}
    </>
  );
};

export default LowerHeroSection;
