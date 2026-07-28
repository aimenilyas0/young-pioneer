import React from "react";
import Image from "next/image";
import group1 from "../../../../public/images/Group1.svg";
import group2 from "../../../../public/images/Group2.svg";
import vector from "../../../../public/images/Vector.svg";

const YPTRankingLogo = () => {
  return (
    <span className="absolute -top-2 sm:-top-7 sm:left-12 md:-top-5 md:left-20 lg:-top-10 lg:left-20">
      <span>
        <Image
          src={vector}
          height={15.69}
          width={32}
          alt="vector 1"
          className="sm:h-[51px] sm:w-[100px] md:h-[46px] md:w-[70px] lg:h-[80px] lg:w-[150px]"
        />
        <span className="absolute left-0 top-[1px] h-[10.34px] w-[28.79px] sm:h-10 sm:w-28 md:h-[50px] md:w-[70px] lg:h-[80px] lg:w-[150px]">
          <Image
            src={group1}
            height={10.34}
            width={28.79}
            alt="group 1"
            className="sm:h-[50px] sm:w-[100px] md:h-[50px] md:w-[100px] lg:h-[80px] lg:w-[150px]"
          />
          <span className="sm: absolute left-1 top-0 h-[22.31px] w-[23.11px] sm:left-10 sm:top-1 sm:w-10 md:left-6 md:top-2 md:h-[60px] md:w-[50px] lg:left-[58px] lg:top-[34px]">
            <Image
              src={group2}
              height={22.31}
              width={23.11}
              alt="group 2"
              className="md:h-[60px] md:w-[50px] "
            />
          </span>
          <span className="absolute left-2 top-[14px] h-[48.17px] w-[24.42px] sm:left-11 sm:top-9 sm:w-10 md:-top-6 md:left-5 md:h-[60px] md:w-[50px] lg:-top-6 lg:left-14">
            <Image
              src={group2}
              height={48.17}
              width={24.42}
              alt="group 2"
              className="md:h-[60px] md:w-[50px]"
            />
          </span>
        </span>
      </span>
    </span>
  );
};
export default YPTRankingLogo;
