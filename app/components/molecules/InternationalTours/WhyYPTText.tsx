"use client";

import React, { useState } from "react";
import Image from "next/image";
import parse from "html-react-parser";

import { Container } from "../..";

type WhyYPTTextProps = {
  tabs: {
    tab_title: string;
    heading_image: string;
    tab_content: string;
  }[];
};

const WhyYPTText = ({ tabs }: WhyYPTTextProps) => {
  const [currentTab, setCurrentTab] = useState(tabs[0].tab_title);

  return (
    <div className="">
      <Container>
        <h2 className="sm:text-2xl-2 mb-3 text-2xl font-medium uppercase">
          why young pioneer tours
        </h2>
        <p className="text-base font-medium text-charcoal">
          Young Pioneer Tours (YPT) started from humble beginnings back in 2008
          by Gareth Johnson and a small group of expats living in China brought
          together by the love of being on the road. Through our own travels we
          learnt what makes and breaks a good trip. Now, with over a decade of
          experience running tours all around the world, we tailor our tours for
          what you, the Pioneer, wants; seeing and experiencing other cultures,
          communicating with others, making new friends and pushing the
          boundaries of adventure travel to create unique memories that will
          stay with you forever.
        </p>
      </Container>
      <div className="my-20 w-full pb-0 pt-7 lg:bg-plaster lg:py-7">
        <Container>
          <div className="flex flex-col items-center justify-between gap-y-10 lg:relative lg:items-start">
            <div className="flex flex-wrap gap-3.5 lg:w-1/4 lg:flex-col xl:w-2/5">
              {tabs?.map((tab, index) => (
                <p
                  key={index}
                  onClick={() => setCurrentTab(tab.tab_title)}
                  className={`cursor-pointer rounded-md ${currentTab === tab.tab_title ? "bg-primary-500 text-white" : "bg-plaster  text-black"} px-6 py-3.5`}
                >
                  {tab.tab_title}
                </p>
              ))}
            </div>
            {tabs?.map(
              (tab, index) =>
                tab.tab_title === currentTab && (
                  <div
                    key={index}
                    className="-top-20.5 lg:max-w-181 right-0 flex w-[calc(100%+40px)] flex-col gap-y-6 bg-primary-500 px-6 py-8 sm:px-14 md:py-12 lg:absolute lg:rounded-xl"
                  >
                    <div className="flex flex-row items-center">
                      <Image
                        src={`${tab.heading_image}`}
                        alt="lock.png"
                        width={100}
                        height={100}
                      />
                      <h3 className="text-3xl uppercase text-white">
                        {currentTab}
                      </h3>
                    </div>
                    <div className="text-base text-white">
                      {parse(tab.tab_content)}
                    </div>
                  </div>
                ),
            )}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default WhyYPTText;
