import React, { ReactNode } from "react";
import Link from "next/link";

type SmoothScrollLinkProps = {
  children: ReactNode;
  href: string;
};

const SmoothScrollLink = ({ href, children }: SmoothScrollLinkProps) => {
  const handleClick = (e: any) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Link href={href} onClick={handleClick}>
      {children}
    </Link>
  );
};

export default SmoothScrollLink;
