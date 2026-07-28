import BookingCards from "@/app/components/molecules/BookingCards/BookingCards";
import React from "react";
import ToursTable from "../../ToursTable/ToursTable";

type TourCardProps = {
  heading: string[];
  tours: {
    id: number;
    month: string;
    title: string;
    status: string;
    start_date: string;
    slug: string;
    end_date: string;
    header_image: string;
    duration: {
      nights: [];
      days: [];
    };
    permalink: string;
    publish_date: string;
    price: string;
    content: string;
  }[];
  largeHeading: string[];
  smallTableData: string[];
  largeTableData: string[];
  listView: boolean;
  selectedMonth: string;
};

const TourCards = ({
  heading,
  tours,
  largeHeading,
  largeTableData,
  listView,
  selectedMonth,
  smallTableData,
}: TourCardProps) => {
  return (
    <div>
      {listView ? (
        <>
          <div className="md:hidden">
            <ToursTable
              smallTableData={smallTableData}
              heading={heading}
              tours={tours}
            />
          </div>
          <div className="hidden md:block">
            <ToursTable
              smallTableData={largeTableData}
              heading={largeHeading}
              tours={tours}
            />
          </div>
        </>
      ) : (
        <div className="grid justify-center gap-6 sm:grid-cols-2 md:grid-cols-3">
          {Array.isArray(tours) &&
            tours?.map((data) => (
              <BookingCards
                key={data.id}
                id={data.id}
                title={data.title}
                month={data.month}
                start_date={data.start_date}
                end_date={data.end_date}
                header_image={data.header_image}
                duration={data.duration}
                permalink={data.permalink}
                publish_date={data.publish_date}
                price={data.price}
                content={data.content}
                status={data.status}
                type="tours"
                slug={data.slug}
              />
            ))}
        </div>
      )}
    </div>
  );
};

export default TourCards;
