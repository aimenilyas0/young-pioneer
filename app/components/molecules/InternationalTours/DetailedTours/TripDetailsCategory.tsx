import React from "react";

import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type TripDetailsCategoryProps = {
  details: {
    id: number;
    name: string;
  }[];
  selectedDetail: string;
  setSelectedDetail: React.Dispatch<React.SetStateAction<string>>;
};

const TripDetailsCategory = ({
  details,
  selectedDetail,
  setSelectedDetail,
}: TripDetailsCategoryProps) => {
  const settings = {
    dots: false,
    responsive: [
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
        },
      },
    ],
    centerPadding: "10px",
  };

  return (
    <React.Fragment>
      <div className="lg:hidden">
        <Slider {...settings}>
          {details.map((data: { id: number; name: string }) => (
            <div key={data.id} className="px-4">
              <h1
                onClick={() => setSelectedDetail(data.name)}
                className="text-neutral-900"
              >
                {data.name}
              </h1>
              {selectedDetail === data.name && (
                <div className="bg-red-500 py-[1px]" />
              )}
            </div>
          ))}
        </Slider>
      </div>
      <div className="hidden lg:flex lg:flex-row lg:justify-between">
        {details.map((data: { id: number; name: string }) => (
          <div key={data.id} className="px-4">
            <h1
              onClick={() => setSelectedDetail(data.name)}
              className="text-neutral-900"
            >
              {data.name}
            </h1>
            {selectedDetail === data.name && (
              <div className="bg-red-500 py-[1px]" />
            )}
          </div>
        ))}
      </div>
    </React.Fragment>
  );
};

export default TripDetailsCategory;
