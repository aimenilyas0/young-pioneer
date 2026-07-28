"use client";

import React from "react";

import FooterSocialMediaLogo from "../../atoms/FooterSocialMediaLogo/FooterSocialMediaLogo";

import instagramLogo from "../../../../public/images/InstagramLogo.svg";
import twitterLogo from "../../../../public/images/TwitterLogo.svg";
import youtubeLogo from "../../../../public/images/YoutubeLogo.svg";
import facebookLogo from "../../../../public/images/FacebookLogo.svg";
import tiktokLogo from "../../../../public/images/TiktokLogo.svg";

const logos = [
  {
    id: 1,
    name: youtubeLogo,
    alt: "Youtube.png",
    path: "https://www.youtube.com/user/youngpioneertube",
  },
  {
    id: 2,
    name: twitterLogo,
    alt: "Twitter.png",
    path: "https://twitter.com/ypioneertours",
  },
  {
    id: 3,
    name: instagramLogo,
    alt: "Instagram.png",
    path: "https://www.instagram.com/youngpioneer",
  },
  {
    id: 4,
    name: facebookLogo,
    alt: "Instagram.png",
    path: "https://www.facebook.com/YoungPioneerTours/",
  },
  {
    id: 5,
    name: tiktokLogo,
    alt: "Instagram.png",
    path: "https://www.tiktok.com/@youngpioneertours",
  },
];

const SocialMediaLogos = () => {
  return (
    <div className="flex flex-row gap-x-4">
      {logos?.map((logo) => (
        <FooterSocialMediaLogo
          logo={logo.name}
          alternative={logo.alt}
          key={logo.id}
          height={20}
          width={20}
          path={logo.path}
        />
      ))}
    </div>
  );
};
export default SocialMediaLogos;
