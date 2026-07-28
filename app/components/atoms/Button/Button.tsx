import React, { createElement, ReactNode } from "react";
import Link from "next/link";
import { tw } from "@/app/utils/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  styles?: string;
  target?: "_blank" | "_self" | "_parent" | "_top" | "framename";
  onClick?: () => void;
}

const Button = (props: ButtonProps) => {
  const { children, href, target, styles = "", onClick } = props;

  const renderElement = href?.length ? Link : "button";
  const classes = tw`flex w-max cursor-pointer items-center justify-center rounded-full bg-primary-500 px-7 py-2.5 text-center text-base font-medium text-plaster transition-all hover:bg-primary-600 focus:ring focus:ring-primary-100 active:bg-primary-700 sm:px-10 md:text-lg ${styles}`;

  const buttonProps = {
    className: classes,
    role: "button",
    "aria-label": children,
    onClick,
  };
  const linkProps = { ...buttonProps, href, target, "aria-label": children };

  return createElement(
    renderElement,
    href ? linkProps : (buttonProps as any),
    children,
  );
};

export default Button;
