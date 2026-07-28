import React from "react";

import InstagramVideos from "./InstagramVideos";
import getAPIData from "@/app/api/getInstagramData";

export default async function Instagram() {
  let data = await getAPIData("0");
  return (
    <div className="flex w-full max-w-72 flex-col gap-y-3.5">
      <h4 className="text-lg font-medium leading-[23px] text-red-200">
        Instagram
      </h4>
      {data ? (
        <InstagramVideos data={data?.media} />
      ) : (
        <p className="text-base font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
}
