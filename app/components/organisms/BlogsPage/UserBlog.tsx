import React from "react";
import Image from "next/image";

import BlogsDetailSection from "../../molecules/ListOfBlogsCard/BlogsDetailSection";

import blogDetails from "../../../../public/images/Blog Details .jpeg";
import DateAndAuthor from "../../molecules/ListOfBlogsCard/DateAndAuthor";

type UserBlogProps = {
  blog: {
    id: number;
    author: string;
    date: string;
    title: string;
    text: string;
    sectionOne: {
      title: string;
      text: string;
    };
    sectionTwo: {
      title: string;
      text: string;
    };
    sectionThree: {
      title: string;
      text: string;
    };
    sectionFour: {
      title: string;
      text: string;
    };
  }[];
};

const UserBlog = ({ blog }: UserBlogProps) => {
  return (
    <div className="mb-20 w-full max-w-[380px] px-5 xs:max-w-[620px] lg:mt-40 lg:max-w-[900px]">
      <Image
        src={blogDetails}
        alt="Blog.png"
        className="h-max w-max rounded-[10px] bg-center bg-no-repeat"
        height={500}
        width={500}
      />
      <DateAndAuthor date={blog[0].date} author={blog[0].author} />
      <div className="mt-5">
        <h2 className="mt-3 text-neutral-900">{blog[0].title}</h2>
        <p className="mt-3 text-[10px] text-slate-500 xs:text-[12px]">
          {blog[0].text}
        </p>
      </div>
      <BlogsDetailSection title={blog[0].title} text={blog[0].text} />
      <BlogsDetailSection
        title={blog[0].sectionOne.title}
        text={blog[0].sectionOne.text}
      />
      <BlogsDetailSection
        title={blog[0].sectionTwo.title}
        text={blog[0].sectionTwo.text}
      />
      <BlogsDetailSection
        title={blog[0].sectionThree.title}
        text={blog[0].sectionThree.text}
      />
      <BlogsDetailSection
        title={blog[0].sectionFour.title}
        text={blog[0].sectionFour.text}
      />
      <div className="mt-5 flex w-full max-w-20 flex-row justify-between">
        <button className="bg-white px-3 py-2">{">"}</button>
        <button className="bg-white px-3 py-2">{"<"}</button>
      </div>
    </div>
  );
};

export default UserBlog;
