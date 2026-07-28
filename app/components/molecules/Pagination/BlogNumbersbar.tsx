"use client";

import axios from "axios";
import React from "react";

type BlogNumbersbarProps = {
  totalBlogs: number;
  blogsPerPage: number;
  currentPage: number;
  setBlogsPerPage: React.Dispatch<React.SetStateAction<number>>;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  getAPIData: (
    currentPage: string,
    postsPerPage: string,
    filter: string,
  ) => Promise<any>;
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
        publish_date?: string | undefined;
        post_image?: string | undefined;
      }[]
    >
  >;
  selectedFilter: string;
  setTotalblogs: React.Dispatch<React.SetStateAction<number>>;

  isSearched: boolean;
  search: string;
};

const BlogNumbersbar = ({
  totalBlogs,
  blogsPerPage,
  currentPage,
  setBlogsPerPage,
  setCurrentPage,
  getAPIData,
  setBlogs,
  selectedFilter,
  setTotalblogs,
  isSearched,
  search,
}: BlogNumbersbarProps) => {
  const handleBlogsPerPageChange = async (event: {
    target: { value: string };
  }) => {
    const selectedBlogsPerPage = parseInt(event.target.value, 10);
    setBlogsPerPage(selectedBlogsPerPage);
    setCurrentPage(1);
    if (isSearched) {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_YPT_URL}/search-blog`,
          {
            search: search,
            posts_per_page: selectedBlogsPerPage.toString(),
            page: "1",
          },
        );
        if (res.status === 200) {
          setBlogs(res.data.posts);
          setTotalblogs(res.data.pagination.total_pages);
        }
      } catch (err) {
        console.log("error in post request", err);
      }
    } else {
      const newData = await getAPIData(
        "1",
        selectedBlogsPerPage.toString(),
        selectedFilter,
      );
      setBlogs(newData?.data.posts);
      setTotalblogs(newData?.data.pagination.total_pages);
    }
  };

  return (
    <div className="ml-5 flex flex-col lg:flex-row lg:items-center">
      <div className="mt-3 flex flex-row items-center lg:mt-0">
        <p className="text-neutral-900">Show</p>
        <select
          className="ml-2 px-3 py-1 text-neutral-900"
          onChange={handleBlogsPerPageChange}
          value={blogsPerPage}
        >
          <option value="5">5 per page</option>
          <option value="10">10 per page</option>
          <option value="15">15 per page</option>
        </select>
      </div>
      <p className="ml-3 mr-3 mt-3 text-[14px] text-neutral-900 lg:mt-0">
        {(currentPage - 1) * blogsPerPage + 1} to {blogsPerPage * currentPage}{" "}
        of {totalBlogs} results
      </p>
    </div>
  );
};

export default BlogNumbersbar;
