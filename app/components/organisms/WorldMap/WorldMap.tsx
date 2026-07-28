"use client";

import MyContext from "@/app/context/context";
import { useRouter } from "next/navigation";
import React, { useContext } from "react";
import Map, { CountryContext } from "react-svg-worldmap";

type WorldMapProps = {
  search: string;
  sm: boolean;
  md: boolean;
  xs: boolean;
  worldMap: {
    value: number;
    country: string;
    slug: string;
    region: string;
    country_name: string;
  }[];
};

const WorldMap = ({ sm, md, xs, worldMap }: WorldMapProps) => {
  const router = useRouter();

  const { setSelectedCountry, setSelectedTour, setSelectedMonth } =
    useContext(MyContext);

  const stylingFunction = ({ countryName }: CountryContext) => {
    const dataCountries = worldMap?.map((item) =>
      item.country_name.toLocaleLowerCase(),
    );

    const lowercaseCountry = countryName.toLowerCase();

    return {
      fill: dataCountries.includes(lowercaseCountry) ? "#f04e55" : "#EFDCC4",
      stroke: "white",
      strokeWidth: 2,
      label: countryName,
      strokeOpacity: 0.2,
      cursor: "pointer",
    };
  };

  const mapSize = md ? "xxl" : sm ? "lg" : xs ? "md" : "sm";

  const handleOnClickMap = ({ countryName }: CountryContext) => {
    const dataCountries = worldMap?.map((item) =>
      item.country_name.toLocaleLowerCase(),
    );
    if (dataCountries.includes(countryName.toLocaleLowerCase())) {
      const filteredCountry = worldMap?.filter(
        (val) =>
          val.country_name.toLocaleLowerCase() ===
          countryName.toLocaleLowerCase(),
      );
      setSelectedCountry(filteredCountry[0].slug);
      setSelectedTour(filteredCountry[0].region);
      setSelectedMonth("");
      router.push("/international-tours");
    }
  };

  return (
    <div className="grid cursor-pointer grid-flow-col justify-center">
      <div>
        <Map
          value-suffix="people"
          size={mapSize}
          data={worldMap}
          backgroundColor="bg-zinc-100"
          borderColor="white"
          styleFunction={stylingFunction}
          richInteraction={true}
          onClickFunction={handleOnClickMap}
          tooltipTextFunction={(context: CountryContext) =>
            `${context.countryName}`
          }
        />
      </div>
    </div>
  );
};

export default WorldMap;
