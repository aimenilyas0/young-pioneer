"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";

const TikTok = () => {
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    const width = window.innerWidth;
    setScreenWidth(width);
  }, [screenWidth]);

  return (
    <div className="flex w-full max-w-72 flex-col gap-y-3.5">
      <h4 className="text-lg font-medium leading-[23px] text-red-200">
        TikTok
      </h4>
      <Script src="https://www.tiktok.com/embed.js" async />
      <div>
        <blockquote
          className="tiktok-embed max-h-97 !m-0 !overflow-auto"
          cite="https://www.tiktok.com/@youngpioneertours"
          data-unique-id="youngpioneertours"
          data-embed-type="creator"
        >
          <section>
            <a
              target="_blank"
              href="https://www.tiktok.com/@youngpioneertours?refer=creator_embed"
            >
              @youngpioneertours
            </a>
          </section>
        </blockquote>
      </div>
    </div>
  );
};

export default TikTok;
