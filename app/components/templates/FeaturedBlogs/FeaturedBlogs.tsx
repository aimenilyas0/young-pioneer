import React from "react";
import {
  Container,
  Divider,
  FeaturedBlogsDesktop,
  FeaturedBlogsSlider,
} from "@/app/components";

type BlogType = {
  post_id: number;
  post_title: string;
  post_categories: string[];
  post_slug: string;
  post_permalink: string;
  post_author: string;
  post_content: string;
  post_date: string;
  post_thumbnail: string;
};

type FeaturedBlogs = {
  blogs: BlogType[];
  paddingTop?: string;
  paddingBottom?: string;
  bgColor?:string
};

const FeaturedBlogs = ({
  blogs,
  paddingTop = "",
  paddingBottom = "",
  bgColor
}: FeaturedBlogs) => {
  return (
    <section className={`${paddingTop} ${bgColor}`}>
      <Container>
        <div>
          <h2 className="mb-9 text-2xl font-medium uppercase xs:text-3xl md:mb-16">
            featured blogs
          </h2>
          <FeaturedBlogsDesktop blogs={blogs} />
          <FeaturedBlogsSlider blogs={blogs} />
        </div>
      </Container>
      <Divider space={paddingBottom} />
    </section>
  );
};

export default FeaturedBlogs;
