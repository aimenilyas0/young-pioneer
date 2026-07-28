"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Container, MenuIcon } from "@/app/components";

import CaretDownArrow from "@/public/icons/regular/CaretArrows/CaretDownArrow";
import CaretUpArrow from "@/public/icons/regular/CaretArrows/CaretUpArrow";
import YptLogo from "@/public/images/YptLogo.png";

type HeaderProps = {
  transparent?: boolean;
  header: Header[];
};

type Header = {
  ID: number;
  title: string;
  slug: string;
  url: string;
  item_image: string | boolean;
  content: string;
  submenu?: Header[];
};

const Header = (props: HeaderProps) => {
  const [isNavClicked, setIsNavClicked] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [selectedSubMenu, setSelectedSubMenu] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [changeBg, setChangeBg] = useState(false);
  const pathname = usePathname();
  const { transparent, header } = props;
  const [submenuTitles, setSubmenuTitles] = useState("");

  const handleOnMouseEnter = (title: string, menu: string) => {
    setIsHovered(true);
    setSelectedTitle(title);
    setSelectedSubMenu(menu);
  };

  const handleOnMouseLeave = () => {
    setIsHovered(false);
    setSelectedTitle("");
  };

  if (pathname) {
    pathname.replace(pathname, "/");
  }

  const changeHeaderBg = () => {
    if (window.scrollY > 10) {
      setChangeBg(true);
    } else {
      setChangeBg(false);
    }
  };

  const Desktop =
    typeof window !== "undefined"
      ? window.matchMedia("only screen and (min-width: 1024px)")
      : undefined;

  if (typeof window !== "undefined") {
    document.addEventListener("scroll", changeHeaderBg);
  }

  const handleIsNavClicked = (event: any) => {
    if (event.matches) {
      setIsNavClicked(false);
    }
  };

  useEffect(() => {
    Desktop && Desktop.addEventListener("change", handleIsNavClicked);
  }, [Desktop]);

  return (
    <header className={`z-1001 sticky top-0`}>
      <div className={`relative `}>
        <div
          className={`z-1001 ${pathname === "/" ? "absolute left-0 right-0" : ""} py-3 ${isNavClicked ? "bg-c-gray" : changeBg ? "bg-primary-500 transition-colors duration-500" : transparent ? "bg-transparent" : "bg-c-gray"}`}
        >
          <Container>
            <div
              className={`relative flex w-full flex-wrap items-start justify-between md:transition-none lg:static lg:top-10 lg:flex-nowrap lg:items-center`}
            >
              <MenuIcon
                isNavClicked={isNavClicked}
                setIsNavClicked={setIsNavClicked}
                pathname={pathname}
                changeBg={changeBg}
                setSubmenuTitles={setSubmenuTitles}
              />
              <Link href="/">
                <div className="w-[100px]">
                  <Image
                    src={
                      changeBg && !isNavClicked
                        ? "http://iwise2dev.youngpioneertours.com/wp-content/uploads/2024/05/cropped-YPT_Logo_Stacked_Plaster-e1715078405709.png"
                        : YptLogo
                    }
                    width={221}
                    height={82}
                    alt="YPT Title"
                    className="w-full object-cover"
                  />
                </div>
              </Link>
              {/* Mobile View */}
              <div
                className={`z-1003 absolute top-[calc(100%+11px)] w-[calc(100%+40px)] -translate-x-5 bg-c-gray px-5 pb-8 pt-10 transition-all lg:static lg:top-0 lg:h-max lg:max-h-max lg:translate-x-0 lg:overflow-y-hidden lg:bg-transparent lg:p-0 ${isNavClicked ? "" : "invisible h-0 max-h-0 w-full overflow-hidden py-0 opacity-0 lg:visible lg:h-max lg:opacity-100"}`}
              >
                <nav>
                  <ul className="h-3/4vh mt-0 flex flex-col items-start gap-5 overflow-y-scroll lg:h-auto lg:flex-row lg:justify-end lg:gap-2">
                    {header?.map((data) => (
                      <li
                        className={`text-16 leading-25 transition-colors ${isNavClicked && "!text-zinc-600"} ${!changeBg && "lg:hover:text-primary-500"} ${pathname === data.slug ? "text-rose-500 lg:text-primary-500" : pathname === "/" ? "text-white" : changeBg ? "text-white" : "text-zinc-600"}`}
                        key={data.ID}
                      >
                        <div className="flex flex-row items-center lg:hidden">
                          <Link
                            href={
                              data.slug !== "services" &&
                              data.slug !== "about" &&
                              data.slug !== "international-tours" &&
                              data.slug !== "north-korea-tours"
                                ? data.slug === "home"
                                  ? "/"
                                  : data.slug || pathname !== data.slug
                                    ? `/${data.slug}`
                                    : "/"
                                : ""
                            }
                            className="py-2 lg:p-3"
                            onMouseEnter={() =>
                              handleOnMouseEnter(
                                data.title,
                                data?.submenu && data?.submenu[0]?.submenu
                                  ? data?.submenu[0]?.submenu[0]?.title
                                  : "",
                              )
                            }
                            onMouseLeave={handleOnMouseLeave}
                            onClick={() => {
                              handleOnMouseEnter(
                                data.title,
                                data?.submenu && data?.submenu[0]?.submenu
                                  ? data?.submenu[0]?.submenu[0]?.title
                                  : "",
                              );
                              if (
                                data.slug !== "international-tours" &&
                                data.slug !== "north-korea-tours" &&
                                data.slug !== "about" &&
                                data.slug !== "services"
                              ) {
                                setIsNavClicked(false);
                              }
                              if (
                                data.slug === "international-tours" ||
                                data.slug === "north-korea-tours"
                              ) {
                                setSubmenuTitles(data.slug);
                              }
                              if (
                                (data.slug === "north-korea-tours" &&
                                  submenuTitles === "north-korea-tours") ||
                                (data.slug === "international-tours" &&
                                  submenuTitles === "international-tours")
                              ) {
                                setIsNavClicked(false);
                                setSubmenuTitles("");
                                if (typeof window !== "undefined") {
                                  window.location.href = `/${data.slug}`;
                                }
                              }
                            }}
                          >
                            {data.title}
                          </Link>
                          {(data.title === "International Tours" ||
                            data.title === "North Korea Tours" ||
                            data.title === "Services" ||
                            data.title === "About") &&
                            (isHovered && selectedTitle === data.title ? (
                              <div className="min-w-3">
                                <CaretUpArrow
                                  size="16"
                                  color={`${isNavClicked ? "#000" : changeBg ? "#fff" : "#F04E55"}`}
                                />
                              </div>
                            ) : (
                              <div className="min-w-3">
                                <CaretDownArrow
                                  size="16"
                                  color={`${isNavClicked ? "#000" : pathname === "/" || changeBg ? "#fff" : "#000"}`}
                                />
                              </div>
                            ))}
                        </div>
                        <div className="hidden lg:flex lg:flex-row lg:items-center">
                          <Link
                            href={
                              data.slug !== "services" && data.slug !== "about"
                                ? data.slug === "home"
                                  ? "/"
                                  : data.slug || pathname !== data.slug
                                    ? `/${data.slug}`
                                    : "/"
                                : ""
                            }
                            className="py-2 lg:p-3"
                            onMouseEnter={() =>
                              handleOnMouseEnter(
                                data.title,
                                data?.submenu && data?.submenu[0]?.submenu
                                  ? data?.submenu[0]?.submenu[0]?.title
                                  : "",
                              )
                            }
                            onMouseLeave={handleOnMouseLeave}
                            onClick={() => {
                              handleOnMouseEnter(
                                data.title,
                                data?.submenu && data?.submenu[0]?.submenu
                                  ? data?.submenu[0]?.submenu[0]?.title
                                  : "",
                              );
                            }}
                          >
                            {data.title}
                          </Link>
                          {(data.title === "International Tours" ||
                            data.title === "North Korea Tours" ||
                            data.title === "Services" ||
                            data.title === "About") &&
                            (isHovered && selectedTitle === data.title ? (
                              <div className="min-w-3">
                                <CaretUpArrow
                                  size="16"
                                  color={`${isNavClicked ? "#000" : changeBg ? "#fff" : "#F04E55"}`}
                                />
                              </div>
                            ) : (
                              <div className="min-w-3">
                                <CaretDownArrow
                                  size="16"
                                  color={`${isNavClicked ? "#000" : pathname === "/" || changeBg ? "#fff" : "#000"}`}
                                />
                              </div>
                            ))}
                        </div>
                        {selectedTitle === data.title &&
                          data.title !== "Home" &&
                          data.title !== "Contact" &&
                          data.title !== "Blog" && (
                            <div className="mx-auto cursor-pointer flex-col items-center rounded-br-[15px] bg-[#F2F3F5] px-10 py-2 text-neutral-700 lg:hidden">
                              {data?.submenu?.map((value) =>
                                value?.submenu?.map((innerValue) => (
                                  <Link
                                    href={
                                      (data.slug === "international-tours" &&
                                        innerValue.slug ===
                                          "international-tours") ||
                                      (data.slug === "north-korea-tours" &&
                                        innerValue.slug === "north-korea-tours")
                                        ? `/${data.slug}`
                                        : data.slug === "north-korea-tours" &&
                                            innerValue.slug ===
                                              "north-korea-faq"
                                          ? `/${innerValue.slug}`
                                          : data.slug === "north-korea-tours" &&
                                              innerValue.slug ===
                                                "independent-tours"
                                            ? `/${innerValue.slug}/${data.slug}`
                                            : (data.slug ===
                                                  "international-tours" &&
                                                  innerValue.slug !==
                                                    undefined) ||
                                                (data.slug ===
                                                  "north-korea-tours" &&
                                                  innerValue.slug !== undefined)
                                              ? `/${data.slug}/${innerValue.slug}`
                                              : data.slug !== "services" &&
                                                  data.slug !== "about"
                                                ? `/${data.slug}/${innerValue.slug !== undefined ? innerValue.slug : ""}`
                                                : innerValue.slug !== undefined
                                                  ? `/${innerValue.slug}`
                                                  : ""
                                    }
                                    key={value.ID}
                                  >
                                    <p
                                      className={`w-fit px-10 py-2 text-neutral-700 ${innerValue.title === selectedSubMenu ? "rounded-[10px] bg-[#5C5D5E] text-white" : ""}`}
                                      key={innerValue.ID}
                                      onClick={() => setIsNavClicked(false)}
                                    >
                                      {innerValue.title}
                                    </p>
                                  </Link>
                                )),
                              )}
                            </div>
                          )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
            {/* Desktop View */}
            <div
              className={`${isHovered ? "flex w-full" : "hidden"}`}
              onMouseEnter={() =>
                handleOnMouseEnter(selectedTitle, selectedSubMenu)
              }
              onMouseLeave={handleOnMouseLeave}
            >
              {header.map((data) => (
                <div
                  key={data.ID}
                  className={`flex-1 ${selectedTitle === data.title ? "z-1001 absolute top-12 block px-10 py-12" : "hidden"}`}
                >
                  {selectedTitle === data.title &&
                    data.title !== "Home" &&
                    data.title !== "Contact" &&
                    data.title !== "Blog" && (
                      <div className="min-h-74 relative hidden w-full after:absolute after:inset-0 after:z-10 after:rounded-bl-xl after:rounded-br-xl after:bg-c-gray after:opacity-85 after:backdrop-blur-lg after:content-[''] lg:grid lg:grid-cols-2">
                        <div className="z-1002 relative rounded-bl-[15px] bg-[#f04e55] px-10 py-10">
                          {data?.submenu?.map((value) => (
                            <>
                              {value?.submenu?.map(
                                (innerValue) =>
                                  selectedSubMenu === innerValue.title && (
                                    <div
                                      className="flex flex-row items-start justify-end gap-5"
                                      key={innerValue.ID}
                                    >
                                      <div className="flex max-h-[200px] w-1/2 max-w-[300px] overflow-hidden rounded-lg">
                                        {innerValue.submenu &&
                                          innerValue.submenu.length > 0 && (
                                            <Image
                                              src={
                                                innerValue.submenu[0]
                                                  .item_image as string
                                              }
                                              alt="Tab.png"
                                              width={300}
                                              height={200}
                                              className="w-full object-cover"
                                            />
                                          )}
                                      </div>
                                      <div className="w-1/2">
                                        <p className="text-base leading-normal text-white">
                                          {innerValue.submenu &&
                                            innerValue.submenu[0].content}
                                        </p>
                                      </div>
                                    </div>
                                  ),
                              )}
                            </>
                          ))}
                        </div>
                        <div className="relative grid cursor-pointer grid-flow-col grid-rows-4 gap-1 rounded-br-[15px] px-10 py-2 text-neutral-700">
                          {data?.submenu?.map((value) =>
                            value?.submenu?.map((innerValue) => (
                              <Link
                                className={`relative z-20 h-max w-fit px-5 py-2 text-neutral-700 ${innerValue.title === selectedSubMenu ? "rounded-[10px] bg-[#5C5D5E] text-white" : ""}`}
                                onMouseEnter={() =>
                                  setSelectedSubMenu(innerValue.title)
                                }
                                href={
                                  (data.slug === "international-tours" &&
                                    innerValue.slug ===
                                      "international-tours") ||
                                  (data.slug === "north-korea-tours" &&
                                    innerValue.slug === "north-korea-tours")
                                    ? `/${data.slug}`
                                    : data.slug === "north-korea-tours" &&
                                        innerValue.slug === "north-korea-faq"
                                      ? `/${innerValue.slug}`
                                      : data.slug === "north-korea-tours" &&
                                          innerValue.slug ===
                                            "independent-tours"
                                        ? `/${innerValue.slug}/${data.slug}`
                                        : (data.slug ===
                                              "international-tours" &&
                                              innerValue.slug !== undefined) ||
                                            (data.slug ===
                                              "north-korea-tours" &&
                                              innerValue.slug !== undefined)
                                          ? `/${data.slug}/${innerValue.slug}`
                                          : data.slug !== "services" &&
                                              data.slug !== "about"
                                            ? `/${data.slug}/${innerValue.slug !== undefined ? innerValue.slug : ""}`
                                            : innerValue.slug !== undefined
                                              ? `/${innerValue.slug}`
                                              : ""
                                }
                                key={value.ID}
                              >
                                {innerValue.title}
                              </Link>
                            )),
                          )}
                        </div>
                      </div>
                    )}
                </div>
              ))}
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
};
export default Header;
