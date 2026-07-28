import Image from "next/image";
import React from "react";

type GalleryBigScreenProps = {
  images: string[];
};

const GalleryBigScreen = ({ images }: GalleryBigScreenProps) => {
  return (
    <div className="mb-12 mt-5 hidden lg:block">
      <div className="flex w-full flex-row gap-0 lg:gap-5 xl:gap-9">
        <div className="flex flex-col lg:gap-5 xl:gap-9">
          <div className="relative h-[315px] w-[300px] lg:w-[280px]">
            <Image
              src={images[0]}
              width={1000}
              height={1000}
              alt="Gallery.pmg"
              className="h-full w-full rounded-2xl object-cover"
            />
            {/* <p className="absolute left-3 top-2 text-[32px] font-bold text-white">
              Turkey
            </p> */}
          </div>
          <div className="relative h-[315px] w-[300px] lg:w-[280px]">
            <Image
              src={images[1]}
              width={1000}
              height={1000}
              alt="Gallery.pmg"
              className="h-full w-full rounded-2xl object-cover"
            />
            {/* <p className="absolute left-3 top-2 text-[32px] font-bold text-white">
              Korea
            </p> */}
          </div>
        </div>
        <div className="relative w-[370px] lg:h-[650px] xl:h-[665px] xl:w-[620px]">
          <Image
            src={images[2]}
            width={1000}
            height={1000}
            alt="Gallery.pmg"
            className="h-full w-full rounded-2xl object-cover"
          />
          {/* <p className="absolute left-5 top-2 text-[32px] font-bold text-white">
            Indonesia
          </p> */}
        </div>
        <div className="flex flex-col gap-5 xl:gap-9">
          <div className="relative h-[315px] w-[300px] lg:w-[280px]">
            <Image
              src={images[3]}
              width={1000}
              height={1000}
              alt="Gallery.pmg"
              className="h-full w-full rounded-2xl object-cover"
            />
            {/* <p className="absolute left-5 top-3 text-[32px] font-bold text-white">
              Japan
            </p> */}
          </div>
          <div className="relative h-[315px] w-[300px] lg:w-[280px]">
            <Image
              src={images[4]}
              width={1000}
              height={1000}
              alt="Gallery.pmg"
              className="h-full w-full rounded-2xl object-cover"
            />
            {/* <p className="absolute left-5 top-3 text-[32px] font-bold text-white">
              Egypt
            </p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryBigScreen;
