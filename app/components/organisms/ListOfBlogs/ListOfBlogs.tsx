import React from "react";
import Image from "next/image";
import parse from "html-react-parser";

import BlogNumbersbar from "../../molecules/Pagination/BlogNumbersbar";
import BlogPagination from "../../molecules/Pagination/BlogPagination";
import DateAndAuthor from "../../molecules/ListOfBlogsCard/DateAndAuthor";
import FilterBlogsDiv from "../../molecules/BlogCategories/FilterBlogsDiv";
import LargeScreenBlog from "../../molecules/ListOfBlogsCard/LargeScreenBlog";
import { Button } from "../..";

type ListOfBlogsProps = {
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
  };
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
  filteredBlogs: {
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
  totalBlogs: number;
  selectedFilter: string;
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  blogsPerPage: number;
  setBlogsPerPage: React.Dispatch<React.SetStateAction<number>>;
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
  setTotalblogs: React.Dispatch<React.SetStateAction<number>>;
  isSearched: boolean;
  search: string;
};

const ListOfBlogs = ({
  filteredBlogs,
  blog,
  selectedFilter,
  setSelectedFilter,
  setBlogsPerPage,
  setCurrentPage,
  currentPage,
  totalBlogs,
  blogsPerPage,
  data,
  getAPIData,
  setBlogs,
  setTotalblogs,
  isSearched,
  search,
}: ListOfBlogsProps) => {
  return (
    <div className="hidden w-full max-w-[66%] lg:block">
      {blog.length >= 1 ? (
        <>
          <div className="max-h-[330px] overflow-hidden rounded-xl object-contain">
            <Image
              src={blog[0]?.post_thumbnail.replace(".local", ".com")}
              width={1000}
              height={1000}
              className="h-full w-full"
              alt="Blog's picture"
            />
          </div>
          <h1 className="mt-5 text-2xl font-semibold text-neutral-900">
            {parse(blog[0]?.post_title)}
          </h1>
          <DateAndAuthor
            date={blog[0].post_date}
            author={blog[0].post_author}
          />
          <p className="py-4 text-sm text-neutral-500">
            {blog[0].post_content?.slice(0, 500) + "...."}
          </p>
          <Button href={`/${blog[0]?.post_slug}`}>Read More</Button>
          <FilterBlogsDiv
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            categories={data?.categories}
          />
          {filteredBlogs?.map(
            (blog: {
              post_id: number;
              post_title: string;
              post_author: string;
              post_slug: string;
              post_date: string;
              post_categories: string | string[];
              post_thumbnail: string;
              post_permalink: string;
              post_content: string;
            }) => <LargeScreenBlog blog={blog} key={blog.post_id} />,
          )}
        </>
      ) : (
        <p className="py-10 text-center text-base font-bold text-red-500">
          No Blogs to show.
        </p>
      )}
      <div className="mb-20 mt-5 flex flex-col lg:flex-row">
        <BlogPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalBlogs={totalBlogs}
          blogsPerPage={blogsPerPage}
          getAPIData={getAPIData}
          setBlogs={setBlogs}
          selectedFilter={selectedFilter}
          setTotalblogs={setTotalblogs}
          isSearched={isSearched}
          search={search}
        />
        <BlogNumbersbar
          totalBlogs={totalBlogs}
          setCurrentPage={setCurrentPage}
          blogsPerPage={blogsPerPage}
          currentPage={currentPage}
          setBlogsPerPage={setBlogsPerPage}
          getAPIData={getAPIData}
          setBlogs={setBlogs}
          selectedFilter={selectedFilter}
          setTotalblogs={setTotalblogs}
          isSearched={isSearched}
          search={search}
        />
      </div>
    </div>
  );
};

export default ListOfBlogs;
