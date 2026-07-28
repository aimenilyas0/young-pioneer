import React from "react";

import ContainerNoPadding from "@/app/components/templates/Container/ContainerNoPadding";

const TripOverview = () => {
  return (
    <ContainerNoPadding>
      <div className="mt-5">
        <h1 className="px-5 uppercase text-neutral-900">trip overview</h1>
        <div className="mt-3 flex flex-col justify-between bg-white px-5 py-5">
          <div className="flex flex-row">
            <div className="flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Start</h3>
              <p className="text-[8px] text-neutral-500">Amman, Jordan</p>
            </div>
            <div className="ml-16 flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Finish</h3>
              <p className="text-[8px] text-neutral-500">Madaba, Jordan</p>
            </div>
          </div>
          <div className="flex flex-row">
            <div className="flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Destinations</h3>
              <p className="text-[8px] text-neutral-500">Jordan</p>
            </div>
            <div className="ml-[53px] flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Ages</h3>
              <p className="text-[8px] text-neutral-500">Min 16</p>
            </div>
          </div>
          <div className="flex flex-row">
            <div className="flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Theme</h3>
              <p className="text-[8px] text-neutral-500">None</p>
            </div>
            <div className="ml-[84px] flex flex-col">
              <h3 className="text-[12px] text-neutral-900">Group Size</h3>
              <p className="text-[8px] text-neutral-500">Min 1 - Min 16 Trip</p>
            </div>
          </div>
        </div>
      </div>
    </ContainerNoPadding>
  );
};

export default TripOverview;
