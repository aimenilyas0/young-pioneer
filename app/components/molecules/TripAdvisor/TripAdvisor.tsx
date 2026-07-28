import React from "react";

import Script from "next/script";
import Image from "next/image";

const TripAdvisor = () => {
  return (
    <div className="flex w-full max-w-72 flex-col gap-y-3.5">
      <h4 className="text-lg font-medium leading-[23px] text-red-200">
        Tripadvisor
      </h4>
      <div
        id="TA_selfserveprop227"
        className="TA_selfserveprop min-h-97 overflow-x-auto bg-white px-5 py-5"
      >
        <div id="CDSWIDSSP" className="widSSP widSSPnarrow sm:w-57.5">
          <a
            className="widSSPClickWrap"
            target="_blank"
            href="https://www.tripadvisor.co.uk/Attraction_Review-g294212-d3158320-Reviews-Young_Pioneer_Tours-Beijing.html"
          ></a>
          <div className="widSSPData cx_brand_refresh">
            <div className="widSSPBranding max-w-44">
              <dl>
                <dt>
                  <a target="_blank" href="https://www.tripadvisor.co.uk/">
                    <Image
                      src={
                        "https://www.tripadvisor.co.uk/img/cdsi/img2/branding/v2/Tripadvisor_lockup_horizontal_secondary_registered-11900-2.svg"
                      }
                      alt="TripAdvisor"
                      className="logo"
                      height={500}
                      width={500}
                    />
                  </a>
                </dt>
              </dl>
            </div>
            <div className="mt-1 max-w-44 bg-[#ACACAC] py-[0.5px]"></div>
            <div className="widSSPComponent">
              <div className="widSSPSummary">
                <dl>
                  <a
                    target="_blank"
                    href="https://www.tripadvisor.co.uk/Attraction_Review-g294212-d3158320-Reviews-Young_Pioneer_Tours-Beijing.html"
                    rel="nofollow"
                  >
                    <dt className="mt-3 text-lg text-[#b0b0b0] md:text-xl">
                      Young Pioneer Tours
                    </dt>
                  </a>
                </dl>
              </div>
            </div>
            <div className="mt-7">
              <div className="widSSPTrvlRtng">
                <dl>
                  <dt className="mt-1 text-xs text-[#ACACAC]">
                    Tripadvisor Traveller Rating
                  </dt>
                  <dd>
                    <div className="mt-1 flex w-44 flex-row items-center justify-between">
                      <div className="flex w-20 flex-row justify-between">
                        <span className="block h-3 w-3 rounded-full bg-[#00AA6C]"></span>
                        <span className="block h-3 w-3 rounded-full bg-[#00AA6C]"></span>
                        <span className="block h-3 w-3 rounded-full bg-[#00AA6C]"></span>
                        <span className="block h-3 w-3 rounded-full bg-[#00AA6C]"></span>
                        <span className="block h-3 w-3 rounded-full bg-[#00AA6C]"></span>
                      </div>
                      <span className="text-xs text-[#ACACAC]">
                        1,105 reviews
                      </span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
            <div className="max-w-44 bg-[#B0B0B0] py-[0.5px]"></div>
            <div className="mt-5">
              <dl>
                <dt className="text-xs text-[#ACACAC]">
                  Recent Traveller Reviews
                </dt>
                <dd className="mt-1">
                  <ul>
                    <li>
                      <span className="text-xs text-[#ACACAC]">
                        “Great trip in Lybia”
                      </span>
                    </li>
                    <li className="-mt-1">
                      <span className="text-xs text-[#ACACAC]">
                        “Yemen tour”
                      </span>
                    </li>
                    <li className="-mt-1">
                      <span className="text-xs text-[#ACACAC]">
                        “Middle East made easy”
                      </span>
                    </li>
                  </ul>
                </dd>
              </dl>
            </div>
            <div className="widSSPAll mt-5">
              <ul className="widSSPReadReview">
                <li>
                  <a
                    target="_blank"
                    href="https://www.tripadvisor.co.uk/Attraction_Review-g294212-d3158320-Reviews-Young_Pioneer_Tours-Beijing.html"
                    id="allreviews"
                    rel="nofollow"
                    className="text-sm text-[#C5292C]"
                  >
                    Read reviews
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Script
        async
        defer
        crossOrigin="anonymous"
        src="https://www.jscache.com/wejs?wtype=selfserveprop&amp;uniq=227&amp;locationId=3158320&amp;lang=en_UK&amp;rating=true&amp;nreviews=3&amp;writereviewlink=false&amp;popIdx=false&amp;iswide=false&amp;border=false&amp;display_version=2"
      />
    </div>
  );
};

export default TripAdvisor;
