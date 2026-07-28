"use client";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import InitialBlog from "../../molecules/ListOfBlogsCard/InitialBlog";
import HomeFeaturedBlogs from "../HomeFeaturedBlogs/HomeFeaturedBlogs";
import BlogNumbersbar from "../../molecules/Pagination/BlogNumbersbar";
import BlogPagination from "../../molecules/Pagination/BlogPagination";
import { Autoplay, FreeMode } from "swiper/modules";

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
  setSelectedFilter: React.Dispatch<React.SetStateAction<string>>;
  selectedFilter: string;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  totalBlogs: number;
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

const ListOfBlogsMobile = ({
  blog,
  filteredBlogs,
  selectedFilter,
  setSelectedFilter,
  currentPage,
  setCurrentPage,
  totalBlogs,
  blogsPerPage,
  setBlogsPerPage,
  data,
  getAPIData,
  setBlogs,
  setTotalblogs,
  isSearched,
  search,
}: ListOfBlogsProps) => {
  return (
    <div className="lg:hidden">
      {blog.length >= 1 ? (
        <>
          <div className="relative">
            {blog && blog.length >= 1 && (
              <InitialBlog
                blog={blog}
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
                categories={data.categories}
              />
            )}
          </div>
          <div>
            <Swiper
              key={Math.random()}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              spaceBetween={24}
              breakpoints={{
                280: {
                  slidesPerView: 1,
                  spaceBetween: 15,
                },
                530: {
                  slidesPerView: 2,
                  spaceBetween: 15,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 15,
                },
              }}
              modules={[Autoplay, FreeMode]}
              className="mySwiper"
            >
              {filteredBlogs?.map((value) => (
                <SwiperSlide key={value.post_id}>
                  <HomeFeaturedBlogs
                    blog={value}
                    index={value.post_id}
                    key={value.post_id}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </>
      ) : (
        <p className="py-10 text-center text-sm font-bold text-red-500">
          No Blogs to show.
        </p>
      )}

      <div className="mb-20 mt-5 flex flex-col lg:flex-row">
        <BlogPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalBlogs={totalBlogs}
          blogsPerPage={blogsPerPage}
          setBlogs={setBlogs}
          getAPIData={getAPIData}
          selectedFilter={selectedFilter}
          setTotalblogs={setTotalblogs}
          isSearched={isSearched}
          search={search}
        />
        <BlogNumbersbar
          totalBlogs={totalBlogs}
          blogsPerPage={blogsPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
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

export default ListOfBlogsMobile;
