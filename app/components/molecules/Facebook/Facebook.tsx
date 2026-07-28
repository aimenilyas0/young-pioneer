import React from "react";
import Script from "next/script";

const Facebook = () => {
  return (
    <div className="flex w-full max-w-72 flex-col gap-y-3.5">
      <h4 className="text-lg font-medium leading-[23px] text-red-200">
        Facebook
      </h4>
      <div className="overflow-x-auto">
        <Script
          async
          defer
          crossOrigin="anonymous"
          src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v9.0&appId=597242117012725"
          nonce="xH3McWON"
        />
        <div
          className="fb-page "
          data-href="https://www.facebook.com/youngpioneertours"
          data-tabs="timeline"
          data-height="387"
          data-small-header="false"
          data-adapt-container-width="true"
          data-hide-cover="false"
          data-show-facepile="false"
          style={{ maxWidth: "288px", width: "100%", minWidth: "100%" }}
        >
          <blockquote
            cite="https://www.facebook.com/youngpioneertours"
            className="fb-xfbml-parse-ignore"
          >
            <a href="https://www.facebook.com/youngpioneertours">
              Young Pioneer Tours
            </a>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default Facebook;
