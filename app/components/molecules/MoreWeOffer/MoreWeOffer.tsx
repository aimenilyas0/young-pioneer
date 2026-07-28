"use client";
import React from "react";
import Image, { StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";

import airplaneSVG from "../../../../public/images/AirplaneVector.svg";
import speakerSVG from "../../../../public/images/SpeakerVector.svg";
import projectSVG from "../../../../public/images/ProjectsVector.png";
import ticketsSVG from "../../../../public/images/Pionner Tickets SVG.svg";

type MoreWeOfferProps = {
  image: StaticImageData;
};

const offersData = [
  {
    id: 1,
    title: "Pioneer Media",
    icon: airplaneSVG,
    slug: "/pioneer-media",
  },
  {
    id: 2,
    title: "YPT Membership Programme",
    icon: speakerSVG,
    slug: "/ypt-membership-programme",
  },
  {
    id: 3,
    title: "Pioneer Projects",
    icon: projectSVG,
    slug: "/pioneer-projects",
  },
  {
    id: 4,
    title: "Pioneer Tickets",
    icon: ticketsSVG,
    slug: "/pioneer-tickets",
  },
  {
    id: 5,
    title: "Pioneer Partnerships",
    icon: projectSVG,
    slug: "/pioneer-partnerships",
  },
];

const MoreWeOffer = ({ image }: MoreWeOfferProps) => {
  const pathname = usePathname();

  return (
    <div className="flex w-full flex-col items-center">
      <div className="hidden w-full lg:block">
        <Image
          src={image}
          alt="Services.png"
          width={500}
          height={500}
          className="w-full"
        />
      </div>
      <div className="w-full rounded-xl bg-white p-6 xs:px-12 xs:py-10">
        <h3 className="mb-6 text-2xl font-semibold uppercase text-bold-black">
          more we offer
        </h3>
        <div className="space-y-5">
          {offersData.map(
            (offer) =>
              pathname !== offer.slug && (
                <div
                  className="flex cursor-pointer flex-row items-center"
                  key={offer.id}
                >
                  <Image
                    src={offer.icon}
                    alt={offer.title}
                    height={20}
                    width={20}
                    className="mr-6"
                  />
                  <Link href={offer.slug}>{offer.title}</Link>
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  );
};

export default MoreWeOffer;
