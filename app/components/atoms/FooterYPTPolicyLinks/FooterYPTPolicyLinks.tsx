"use client";

import Link from "next/link";
import React from "react";

const data = [
  {
    id: 1,
    name: "Terms & Conditions",
    path:'/terms-and-conditions'
  },
  {
    id: 2,
    name: "Payment Policy",
    path:'/payment-policy'
  },
  {
    id: 3,
    name: "Write For Us",
    path:'/write-for-us'
  },
  {
    id: 4,
    name: "YPT Links",
    path:'/ypt-links'
  },
];

const FooterYPTPolicyLinks = () => {
  return (
    <div className="flex cursor-pointer w-full flex-col justify-between space-y-5 lg:flex-row lg:gap-x-5 lg:space-y-0 xl:gap-x-11">
      {data?.map((value) => (
        <Link href={value.path} key={value.id} className="text-[12px] text-red-200 lg:text-[15px]">
          {value.name}
        </Link>
      ))}
    </div>
  );
};
export default FooterYPTPolicyLinks;
