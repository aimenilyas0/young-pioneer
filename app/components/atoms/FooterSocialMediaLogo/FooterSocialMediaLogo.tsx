import React from "react";
import Image from "next/image";
import Link from "next/link";

type FooterSocialMediaLogoProps = {
  logo: string;
  alternative: string;
  height: number;
  width: number;
  path: string;
};

const FooterSocialMediaLogo = ({
  logo,
  alternative,
  height,
  width,
  path,
}: FooterSocialMediaLogoProps) => {
  return (
    <Link href={path} target="_blank">
      <Image
        key={logo}
        src={logo}
        alt={alternative}
        width={width}
        height={height}
      />
    </Link>
  );
};

export default FooterSocialMediaLogo;
