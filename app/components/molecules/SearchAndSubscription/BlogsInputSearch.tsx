"use client";

import React from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import { Input } from "../..";

import MagnifyingGlass from "@/public/icons/regular/MagnifyingGlass/MagnifyingGlass";

import "react-toastify/dist/ReactToastify.css";

type BlogsInputSearchProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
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

const BlogsInputSearch = ({
  search,
  setSearch,
  blogsPerPage,
  currentPage,
  setBlogs,
  setIsSearched,
  singlePageBlog,
  setTotalblogs,
  totalBlogs,
  setSinglePageBlog,
}: BlogsInputSearchProps) => {
  const router = useRouter();

  const handleSearch = async () => {
    try {
      const toastId = toast.loading("Searching...");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_YPT_URL}/search-blog`,
        {
          search: search,
          posts_per_page: blogsPerPage,
          page: currentPage,
        },
      );
      if (res.status === 200) {
        toast.update(toastId, {
          render: () => "Done!",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });
        setBlogs && setBlogs(res.data.posts);
        setTotalblogs && setTotalblogs(res?.data?.pagination.total_pages);
        if (singlePageBlog) {
          router.push("/blog");
          try {
            const res = await axios.post(
              `${process.env.NEXT_PUBLIC_YPT_URL}/search-blog`,
              {
                search: search,
                posts_per_page: blogsPerPage,
                page: currentPage,
              },
            );
            if (res.status === 200) {
              toast.update(toastId, {
                render: () => "Done!",
                type: "success",
                isLoading: false,
                autoClose: 3000,
              });
              setBlogs && setBlogs(res.data.posts);
              setTotalblogs && setTotalblogs(res?.data?.pagination.total_pages);
              setSinglePageBlog && setSinglePageBlog(false);
            }
          } catch (err) {
            console.log("error in posting:", err);
          }
        }
        if (search) {
          setIsSearched(true);
        } else {
          setIsSearched(false);
        }
      }
    } catch (err) {
      console.log("error in posting:", err);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="px-5 lg:max-w-[400px]">
      <div className="relative">
        <Input
          type="search"
          handleOnChange={setSearch}
          value={search}
          styles="rounded-[7px] bg-white"
          placeholder="Search"
          handleOnKeyDown={handleKeyDown}
        />
        <div
          onClick={() => handleSearch}
          className="absolute -right-3 bottom-0 top-0 flex cursor-pointer items-center justify-center"
        >
          <MagnifyingGlass size="41" />
        </div>
      </div>
    </div>
  );
};

export default BlogsInputSearch;
