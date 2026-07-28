"use client";
import React, { useContext, useState } from "react";

import SuggestedBlogs from "../../organisms/SuggestedBlog/SuggestedBlogs";
import SearchAndSubscription from "../../organisms/SearchAndSubscription/SearchAndSubscription";
import MyContext from "@/app/context/context";

type blogs = {
  post_id: number;
  post_title: string;
  post_author: string;
  post_slug: string;
  post_date: string;
  post_categories: string | string[];
  post_thumbnail: string;
  post_permalink: string;
  post_content: string;
};

type SinglePageBlogprops = {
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
};

const SinglePageBlog = ({ mostRead }: SinglePageBlogprops) => {
  const { search, setSearch, totalBlogs, setTotalblogs, setBlogs } =
    useContext(MyContext);

  const [email, setEmail] = useState("");
  const [isSearched, setIsSearched] = useState(false);
  const [singlePageBlog, setSinglePageBlog] = useState(true);

  return (
    <div>
      <SearchAndSubscription
        search={search}
        setSearch={setSearch}
        email={email}
        setEmail={setEmail}
        currentPage={1}
        blogsPerPage={5}
        setIsSearched={setIsSearched}
        singlePageBlog={singlePageBlog}
        totalBlogs={totalBlogs}
        setTotalblogs={setTotalblogs}
        setBlogs={setBlogs}
      />
      <SuggestedBlogs path="yes" posts={mostRead} type="Most Popular" />
    </div>
  );
};

export default SinglePageBlog;
