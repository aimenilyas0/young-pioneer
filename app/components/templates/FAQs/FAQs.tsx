import React, { useState } from "react";
import Image from "next/image";

import ContainerNoPadding from "../Container/ContainerNoPadding";

import carteUp from "../../../../public/images/CaretUp.svg";
import carteDown from "../../../../public/images/CaretDown.svg";

const FAQsList = [
  {
    id: 1,
    question: "How to book excurions",
    answer: `Booking excursions is easy! Simply browse our website, select
      the excursions you're interested in, choose your preferred
      dates, and proceed to checkout.`,
    flag: false,
  },
  {
    id: 2,
    question: "Are meals included?",
    answer: `Booking excursions is easy! Simply browse our website, select
      the excursions you're interested in, choose your preferred
      dates, and proceed to checkout.`,
    flag: false,
  },
  {
    id: 3,
    question: "Is transportation included?",
    answer: `Booking excursions is easy! Simply browse our website, select
      the excursions you're interested in, choose your preferred
      dates, and proceed to checkout.`,
    flag: false,
  },
];

const FAQs = () => {
  const [FAQs, setFAQs] = useState(FAQsList);

  return (
    <ContainerNoPadding>
      <div className="xs:max-w-[620px] w-full max-w-[380px] px-5 py-5 sm:max-w-[750px] md:max-w-[1000px] lg:mt-20 lg:max-w-[1260px]">
        <h1 className="mt-2 text-neutral-900 lg:text-[20px]">FAQs</h1>
        <h4 className="xs:text-[12px] mt-2 text-[10px] text-neutral-700 lg:text-[15px]">
          Find answers to common questions about booking excursions and
          traveling through young pioneer tours.
        </h4>
        {FAQs?.map((data, index) => (
          <div className="mt-3 flex flex-col transition-all" key={data.id}>
            <div className="flex flex-row justify-between">
              <h3 className="xs:16px text-[14px] text-neutral-900 lg:text-[18px]">
                {data.question}
              </h3>
              <Image
                src={data.flag ? carteUp : carteDown}
                alt="Arrow.png"
                onClick={() => {
                  const updatedFAQsList = [...FAQsList];
                  updatedFAQsList[index].flag = !data.flag;
                  setFAQs(updatedFAQsList);
                }}
                height={10}
                width={10}
              />
            </div>
            <p
              className={
                data.flag
                  ? "xs:text-[12px] mt-1 block text-[10px] text-neutral-900 lg:text-[15px]"
                  : "xs:text-[12px] mt-1 hidden text-[10px] text-neutral-900 lg:text-[15px]"
              }
            >
              {data.answer}
            </p>
            <div className="mt-1 h-[1px] bg-zinc-400" />
          </div>
        ))}
      </div>
    </ContainerNoPadding>
  );
};

export default FAQs;
