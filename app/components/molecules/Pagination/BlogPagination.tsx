"use client";

import React from "react";
import axios from "axios";

type BlogPaginationProps = {
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  totalBlogs: number;
  blogsPerPage: number;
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
  getAPIData: (
    currentPage: string,
    postsPerPage: string,
    filter: string,
  ) => Promise<any>;
  selectedFilter: string;
  setTotalblogs: React.Dispatch<React.SetStateAction<number>>;
  isSearched: boolean;
  search: string;
};

const BlogPagination = ({
  currentPage,
  setCurrentPage,
  totalBlogs,
  blogsPerPage,
  setBlogs,
  selectedFilter,
  getAPIData,
  setTotalblogs,
  isSearched,
  search,
}: BlogPaginationProps) => {
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  const handleNextPage = () => {
    const totalPages = Math.ceil(totalBlogs / blogsPerPage);
    if (currentPage < totalPages) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const totalPages = Math.ceil(totalBlogs / blogsPerPage);
  const displayPageNumbers = () => {
    const visiblePageCount = 3;
    if (totalPages <= visiblePageCount) {
      return pageNumbers;
    }
    const halfVisiblePages = Math.floor(visiblePageCount / 2);
    let startPage = currentPage - halfVisiblePages;
    let endPage = currentPage + halfVisiblePages;
    if (startPage <= 0) {
      startPage = 1;
      endPage = visiblePageCount;
    }
    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = totalPages - visiblePageCount + 1;
    }

    const pagesToDisplay = Array.from(
      { length: endPage - startPage + 1 },
      (_, index) => startPage + index,
    );
    return [
      ...(startPage > 1 ? [1, "..."] : []),
      ...pagesToDisplay,
      ...(endPage < totalPages ? ["...", totalPages] : []),
    ];
  };

  const handlePageClick = async (pageNumber: React.SetStateAction<number>) => {
    setCurrentPage(pageNumber);
    if (isSearched) {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_YPT_URL}/search-blog`,
        {
          search: search,
          posts_per_page: blogsPerPage,
          page: currentPage,
        },
      );
      if (res.status === 200) {
        setBlogs(res?.data.posts);
        setTotalblogs(res?.data.pagination.total_pages);
      }
    } else {
      const newData = await getAPIData(
        pageNumber.toString(),
        blogsPerPage.toString(),
        selectedFilter,
      );
      setBlogs(newData?.data.posts);
      setTotalblogs(newData?.data.pagination.total_pages);
    }
  };

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <div className="flex flex-row">
      <button
        onClick={handlePrevPage}
        className="border border-slate-300 bg-white px-3 py-1 text-neutral-700"
      >
        {"<"}
      </button>
      {displayPageNumbers().map((pageNumber, index) => (
        <button
          key={index}
          className={`bg-white px-3 py-1 text-neutral-700 ${currentPage == pageNumber ? "border border-sky-400" : "border border-slate-300"}`}
          onClick={() =>
            typeof pageNumber === "number" ? handlePageClick(pageNumber) : null
          }
          disabled={currentPage === pageNumber}
        >
          {pageNumber}
        </button>
      ))}
      <button
        onClick={handleNextPage}
        className="border border-slate-300 bg-white px-3 py-1 text-neutral-700"
      >
        {">"}
      </button>
    </div>
  );
};

export default BlogPagination;
