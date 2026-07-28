import React from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import AboutHeroImg from "../../../../public/images/about-hero.png";
import getStaticHTMLText from "@/app/api/getStaticHTMLText";

const Employment = async () => {
  const data = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/page/employment`,
  );

  const cleanHTML = DOMPurify.sanitize(data?.content as string);

  return (
    <>
      {data ? (
        <div className="flex flex-col py-20 md:flex-row md:gap-10 lg:gap-10">
          <div className="about employment">
            <h2>Employment</h2>
            <div className="about">
              {cleanHTML && (
                <div className="about-content">{parse(cleanHTML)}</div>
              )}
            </div>
          </div>
          <div className="hidden w-1/2 self-baseline md:block lg:w-2/5">
            <Image
              src={AboutHeroImg}
              alt="human"
              width={1000}
              height={1000}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </>
  );
};

export default Employment;
