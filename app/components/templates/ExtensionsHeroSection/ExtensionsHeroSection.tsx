import React from "react";
import BookingCards from "../../molecules/BookingCards/BookingCards";
import { Container } from "../..";

type ExtensionsHeroSectionProps = {
  extensions: {
    id: number;
    title: string;
    permalink: string;
    featured_image: string;
    slug: string;
    content: string;
  }[];
};

const ExtensionsHeroSection = ({ extensions }: ExtensionsHeroSectionProps) => {
  return (
    <div
      // className="flex flex-col flex-wrap justify-center sm:flex-row sm:justify-between sm:gap-1"
      className="grid grid-cols-1 justify-center gap-5 xs:grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
    >
      {extensions?.map((data) => (
        <BookingCards
          key={data.id}
          id={data.id}
          title={data.title}
          header_image={data.featured_image}
          content={data.content}
          permalink={data.permalink}
          slug={data.slug}
          type="tour-extensions"
        />
      ))}
    </div>
  );
};

export default ExtensionsHeroSection;
