import React from "react";
import Image from "next/image";
import parse from "html-react-parser";

import { Container, Divider } from "@/app/components";

type AboutUsProps = {
  whoWeAre: {
    title: string;
    content: string;
    featured_image: string;
  };
};

const AboutUs = ({ whoWeAre }: AboutUsProps) => {
  return (
    <section className="bg-skin">
      <Divider space="pt-6.5 sm:pt-10 md:pt-16 lg:pt-28" />
      <Container>
        <h3 className="mb-5 text-center text-2xl uppercase xs:text-3xl">
          {whoWeAre.title}
        </h3>
        <div className="flex md:flex-row flex-col items-center gap-4 md:items-center">
          <div className="flex max-w-[200px] flex-shrink-0">
            <Image
              src={whoWeAre.featured_image}
              width={400}
              height={400}
              alt="Traveler's Choice"
              className="w-full object-cover"
            />
          </div>
          <div>
            <div className="whoWeAre text-sm text-center md:text-start leading-tight sm:text-base lg:text-lg">
              {parse(whoWeAre.content)}
            </div>
          </div>
        </div>
      </Container>
      <Divider space="pt-6.5 sm:pt-10 md:pt-16 lg:pt-28" />
    </section>
  );
};

export default AboutUs;
