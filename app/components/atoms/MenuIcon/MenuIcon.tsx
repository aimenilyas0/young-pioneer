import React from "react";

type NavbarMenuIconProps = {
  isNavClicked: boolean;
  setIsNavClicked: React.Dispatch<React.SetStateAction<boolean>>;
  setSubmenuTitles?: React.Dispatch<React.SetStateAction<string>>;
  pathname?: string;
  changeBg?: boolean;
};

const MenuIcon = ({
  isNavClicked,
  setIsNavClicked,
  pathname,
  changeBg,
  setSubmenuTitles,
}: NavbarMenuIconProps) => {
  return (
    // menu icons
    <div
      className={`z-1004 flex h-8 w-8 cursor-pointer flex-col justify-between border ${isNavClicked ? "border-gray-500" : pathname === "/" || changeBg ? "border-white" : "border-gray-500"} px-1 py-2 lg:hidden`}
      onClick={() => {
        setIsNavClicked(!isNavClicked);
        setSubmenuTitles && setSubmenuTitles("");
      }}
    >
      <div
        className={`h-[2px] w-full rounded-full ${isNavClicked ? "bg-gray-500" : pathname === "/" || changeBg ? "bg-white" : "bg-gray-500"} transition-all ${isNavClicked ? "origin-[4px_5px] rotate-45" : ""}`}
      ></div>
      <div
        className={`h-[2px] w-[15px] rounded-full ${isNavClicked ? "bg-gray-500" : pathname === "/" || changeBg ? "bg-white" : "bg-gray-500"} transition-all ${isNavClicked ? "invisible h-0 w-0 opacity-0" : ""}`}
      ></div>
      <div
        className={`h-[2px] w-[7px] rounded-full ${isNavClicked ? "bg-gray-500" : pathname === "/" || changeBg ? "bg-white" : "bg-gray-500"} transition-all ${isNavClicked ? "w-full origin-[4px_-2px] -rotate-45" : ""}`}
      ></div>
    </div>
  );
};

export default MenuIcon;
