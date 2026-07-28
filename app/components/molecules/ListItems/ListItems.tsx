import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type ListItemsProps = {
  image: StaticImageData;
  email: string;
  description: string;
  alt: string;
};

const ListItems = ({ image, email, description, alt }: ListItemsProps) => {
  return (
    <div className="flex flex-row items-center space-x-5 lg:space-x-7">
      <Image
        src={image}
        alt={alt}
        width={20}
        height={20}
        className="h-10 w-10"
      />
      <div className="flex flex-col font-semibold">
        <Link
          href={`mailto:${email}`}
          className="break-all text-sm text-charcoal xs:text-base sm:text-xl md:text-2xl"
        >
          {email}
        </Link>
        <h5 className="text-sm xs:text-base">{description}</h5>
      </div>
    </div>
  );
};

export default ListItems;
