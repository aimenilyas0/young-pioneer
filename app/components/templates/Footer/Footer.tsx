import React from "react";
import Image from "next/image";

import FooterYPTPolicyLinks from "../../atoms/FooterYPTPolicyLinks/FooterYPTPolicyLinks";
import SocialMediaLogos from "../../molecules/SocialMediaLogos/SocialMediaLogos";
import FooterSocialMediaImages from "../../organisms/SocialMediaPlugins/SocialMediaPlugins";
import Container from "../Container/Container";

const Footer = () => {
  return (
    <footer className="w-full bg-[#f04e55] py-7">
      <Container>
        <div className="flex">
          <div className="flex w-full flex-col-reverse justify-between gap-5 xs:flex-row lg:hidden">
            <div className="flex w-max flex-col justify-between">
              <div className="mt-5 flex flex-col space-y-5">
                <div className="mt-2 w-24 h-24">
                  <Image
                    src={
                      "http://iwise2dev.youngpioneertours.com/wp-content/uploads/2024/05/cropped-YPT_Logo_Stacked_Plaster-e1715078405709.png"
                    }
                    alt="YPT Initials.png"
                    width={99}
                    height={66}
                  />
                </div>
                <FooterYPTPolicyLinks />
              </div>
              <div className="flex flex-col justify-between space-y-2">
                <SocialMediaLogos />
                <p className="w-full max-w-[165px] text-[10px] font-medium text-red-200">
                  ©YoungPioneerTours.com {new Date().getFullYear()}. All rights
                  reserved.
                </p>
              </div>
            </div>
            <FooterSocialMediaImages />
          </div>
          <div className="hidden w-full lg:flex lg:flex-col lg:gap-8">
            <div>
              <FooterSocialMediaImages />
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center gap-x-6">
                <div className="w-24 h-24">
                  <Image
                    src={
                      "http://iwise2dev.youngpioneertours.com/wp-content/uploads/2024/05/cropped-YPT_Logo_Stacked_Plaster-e1715078405709.png"
                    }
                    alt="YPT Initials.png"
                    width={99}
                    height={66}
                  />
                </div>
                <FooterYPTPolicyLinks />
              </div>
              <div className="flex flex-row items-center lg:gap-x-3 xl:gap-x-6">
                <p className="text-[10px] font-medium text-red-200">
                  ©YoungPioneerTours.com {new Date().getFullYear()}. All rights
                  reserved.
                </p>
                <SocialMediaLogos />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
export default Footer;
