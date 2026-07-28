import React from "react";
import Link from "next/link";
import Image from "next/image";
import SuggestedBlogCard from "../../molecules/SuggestedBlogCard/SuggestedBlogCard";

type SuggestedBlogsProps = {
  posts?: {
    post_id: number;
    post_title: string;
    post_slug: string;
    post_categories: string | string[];
    post_permalink: string;
    post_date: string;
    post_author: string;
    post_thumbnail: string;
    post_content: string;
    post_excerpt?: string;
  }[];
  type: string;
  path?: string;
};

const SuggestedBlogs = ({ posts, type, path }: SuggestedBlogsProps) => {
  return (
    // <div className="w-full max-w-[380px] px-5 pb-8 xs:max-w-[620px] lg:max-w-[400px]">
    <div className="pb-5 lg:px-5">
      <h3 className="text-xl font-medium text-bold-black">{type}</h3>
      <div className="flex flex-col gap-y-5">
        {posts && posts.length >= 1 ? (
          posts?.map((blog) => (
            <SuggestedBlogCard
              key={blog.post_id}
              post_permalink={blog.post_permalink}
              post_thumbnail={blog.post_thumbnail}
              post_title={blog.post_title}
              post_content={blog.post_content}
              post_excerpt={blog.post_excerpt}
              post_slug={blog.post_slug}
              path={path}
            />
          ))
        ) : (
          <p className="py-10 text-center text-base font-bold text-rose-500">
            No Posts Available.
          </p>
        )}
      </div>
    </div>
  );
};

export default SuggestedBlogs;
