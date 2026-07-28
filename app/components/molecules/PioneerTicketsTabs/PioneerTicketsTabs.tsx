"use client";
import React, { useState, useId } from "react";
import Link from "next/link";
import parse from "html-react-parser";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CrestCircularLeft from "@/public/icons/regular/CricularArrows/CaretCircularLeft";
import CrestCircularRight from "@/public/icons/regular/CricularArrows/CaretCircularRight";

interface TabData {
  tab_title: string;
  tab_content: string;
  more_info_link: string;
  activeTab?: boolean;
}

interface PioneerTicketsTabsProps {
  tabsData: {
    tab_title: string;
    tab_content: string;
    more_info_link: string;
    activeTab?: boolean;
    // tabId: string;
  }[];
}

const generateTabIds = (tabsData: TabData[]) => {
  return tabsData?.map(() => Math.random().toString(36).substring(7));
};

const PioneerTicketsTabs = ({ tabsData }: PioneerTicketsTabsProps) => {
  const tabIds = generateTabIds(tabsData);

  tabsData?.map((tab, index) => ({
    ...tab,
    activeTab: false,
    tabId: tabIds[index],
  }));

  const [tabs, setTabs] = useState(
    tabsData?.map((tab, index) => ({
      ...tab,
      activeTab: index === 0,
      tabId: tabIds[index],
    })),
  );

  const handleActiveTab = (tabTitle: string) => {
    const updatedTabs = tabs?.map((tab) => ({
      ...tab,
      activeTab: tab.tab_title === tabTitle,
    }));
    setTabs(updatedTabs);
  };

  const activeTab = tabs.find((tab) => tab.activeTab);

  tabsData ? (tabsData[0].activeTab = true) : "";

  const [swiper, setSwiper] = useState<any>(null);

  const goNext = () => {
    swiper.slideNext();
  };

  const goPrev = () => {
    swiper.slidePrev();
  };

  return (
    <div className="">
      <div className="relative flex justify-between rounded-t-xl bg-plaster px-2">
        <button
          className="absolute -left-6 top-0.5 z-10 xs:left-0 md:hidden"
          onClick={goPrev}
        >
          <CrestCircularLeft />
        </button>
        <button
          className="absolute right-0 top-0.5 z-10 md:hidden"
          onClick={goNext}
        >
          <CrestCircularRight />
        </button>
        <Swiper
          slidesPerView={"auto"}
          modules={[Pagination, Navigation]}
          onSwiper={(swiper) => setSwiper(swiper)}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
          }}
          breakpoints={{
            280: {
              centeredSlides: true,
            },
            768: {
              centeredSlides: false,
            },
          }}
          className="mySwiper"
        >
          {tabs?.map((tab, index) => (
            <SwiperSlide key={index}>
              <button
                key={tab.tab_title}
                onClick={() => handleActiveTab(tab.tab_title)}
                className={`rounded-lg-5 relative flex items-center justify-center transition-all ${
                  tab.activeTab === true
                    ? "after:absolute after:bottom-0 after:h-0.5 after:w-full after:bg-primary-500"
                    : "hover:after:absolute hover:after:bottom-0 hover:after:h-0.5 hover:after:w-full hover:after:bg-primary-500"
                } px-3 py-3 text-lg font-medium transition-all `}
              >
                {tab.tab_title}
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="rounded-b-xl bg-white p-5 text-base text-charcoal">
        <div className="mb-2">{activeTab && parse(activeTab.tab_content)}</div>
        <Link
          target="_blank"
          className="text-primary-500 transition-all hover:text-primary-600"
          href={`${activeTab?.more_info_link}`}
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default PioneerTicketsTabs;
