import React, { useState } from "react";
import Image from "next/image";

import carteUp from "../../../../public/images/CaretUp.svg";
import { Container, Divider } from "../..";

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
    <section>
      <Divider space="pt-24" />
      <Container>
        <div className="w-full py-5">
          <h2 className="mt-2 text-3xl font-medium">FAQs</h2>
          <p className="text-charcoal mb-14 mt-2 text-lg font-medium">
            Find answers to common questions about booking excursions and
            traveling through young pioneer tours.
          </p>
          {FAQs?.map((data, index) => (
            <div
              className="flex cursor-pointer flex-col transition-all"
              key={data.id}
              onClick={() => {
                const updatedFAQsList = [...FAQsList];
                updatedFAQsList[index].flag = !data.flag;
                setFAQs(updatedFAQsList);
              }}
            >
              <div className="flex flex-row justify-between">
                <h3 className="text-xl font-medium">{data.question}</h3>
                <Image
                  src={carteUp}
                  alt="arrow"
                  className={`transition-all ${data.flag ? "rotate-180" : ""}`}
                  height={20}
                  width={20}
                />
              </div>
              <p
                className={`text-bold-black block text-base transition-all ${data.flag ? "mt-1 h-full pt-2" : "h-0 overflow-hidden opacity-0"}`}
              >
                {data.answer}
              </p>
              <div className="bg-charcoal mb-5 mt-5 h-px" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQs;
