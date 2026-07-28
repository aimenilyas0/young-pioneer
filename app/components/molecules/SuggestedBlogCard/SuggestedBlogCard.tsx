import React from "react";
import Link from "next/link";
import Image from "next/image";

type SuggestedBlogCardProps = {
  post_permalink: string;
  post_thumbnail: string;
  post_title: string;
  post_content?: string;
  post_excerpt?: string;
  post_slug: string;
  path?: string;
};

const SuggestedBlogCard = ({
  post_permalink,
  post_thumbnail,
  post_title,
  post_content,
  post_excerpt,
  post_slug,
  path,
}: SuggestedBlogCardProps) => {
  return (
    <Link href={`/${post_slug}`}>
      <div className="mt-2 flex cursor-pointer flex-col items-center gap-y-5 rounded-[10px] bg-white transition-all xs:flex-row lg:max-w-[620px]">
        <div className="h-56 w-full xs:h-40 xs:w-4/12 lg:h-44 lg:w-5/12">
          <Image
            src={post_thumbnail}
            width={1000}
            height={1000}
            alt="Blog's picture.png"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-4 px-4 py-6 xs:w-8/12">
          <h6 className="line-clamp-2 break-all text-base font-semibold text-bold-black xs:line-clamp-1">
            {post_title}
          </h6>
          <p className="line-clamp-3 break-all py-1 text-[8px] text-slate-500 transition-all xs:text-sm lg:line-clamp-4">
            {post_content ? post_content : post_excerpt}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default SuggestedBlogCard;
