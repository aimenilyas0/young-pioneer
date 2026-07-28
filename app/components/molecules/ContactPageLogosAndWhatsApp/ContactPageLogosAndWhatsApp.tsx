import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../..";

import facebookLogo from "../../../../public/images/ContactFacebookLogo.svg";
import instagramLogo from "../../../../public/images/ContactInstagramLogo.svg";
import tiktokLogo from "../../../../public/images/ContactTiktokLogo.svg";
import twitterLogo from "../../../../public/images/ContactTwitterLogo.svg";
import youtubeLogo from "../../../../public/images/ContactYoutubeLogo.svg";
import whatsappLogo from "../../../../public/images/WhatsApp logo.svg";

const logos = [
  {
    id: 1,
    name: instagramLogo,
    alt: "Instagram",
    href: "https://www.instagram.com/youngpioneer",
  },
  {
    id: 2,
    name: facebookLogo,
    alt: "Facebook",
    href: "https://www.facebook.com/YoungPioneerTours/",
  },
  {
    id: 3,
    name: tiktokLogo,
    alt: "TikTok",
    href: "https://www.tiktok.com/@youngpioneertours",
  },
  {
    id: 4,
    name: youtubeLogo,
    alt: "Youtube",
    href: "https://www.youtube.com/user/youngpioneertube",
  },
  {
    id: 5,
    name: twitterLogo,
    alt: "Twitter",
    href: "https://twitter.com/ypioneertours",
  },
];

const ContactPageLogosAndWhatsApp = () => {
  return (
    <div className="flex flex-col-reverse items-center justify-center md:flex-row lg:mr-auto lg:w-max lg:flex-row">
      <Button
        href={
          "https://api.whatsapp.com/send/?phone=971585982917&text=I%27m+interested+in+Young+Pioneer+Tours&type=phone_number&app_absent=0"
        }
        target="_blank"
      >
        <span className="mr-2 h-10 w-10">
          <Image
            src={whatsappLogo}
            alt="WhatsApp Logo"
            height={40}
            width={40}
          />
        </span>
        Click to Chat
      </Button>
      <ul className="mb-6 flex space-x-6 md:mb-0 md:ml-10">
        {logos?.map((logo) => (
          <li key={logo.id} className="transition-all hover:opacity-70">
            <Link href={logo.href} target="_blank">
              <Image src={logo.name} alt={logo.alt} width={32} height={32} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactPageLogosAndWhatsApp;
