import React from "react";
import { Button, Divider } from "../..";

type BookingTableProps = {
  heading: string[];
  smallTableData: string[];
  tours: {
    id: number;
    month: string;
    title: string;
    start_date: string;
    end_date: string;
    header_image: string;
    slug: string;
    duration: {
      nights: [];
      days: [];
    };
    permalink: string;
    publish_date: string;
    price: string;
    content: string;
  }[];
};

const ToursTable = ({ heading, tours, smallTableData }: BookingTableProps) => {
  return (
    <div className="grid w-full grid-flow-col justify-center">
      <table className="text-xs-0 sm:text-sm xl:text-base">
        <thead className="w-full text-bold-black">
          <tr>
            {heading.map((headingName, index) => (
              <th
                key={index}
                className="p-2 text-left font-semibold sm:p-3 lg:p-5 lg:text-base xl:p-4"
              >
                {headingName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="w-full">
          {Array.isArray(tours) &&
            tours?.map((rowData, rowIndex): any => (
              <React.Fragment key={rowIndex}>
                <tr
                  key={rowIndex}
                  className="rounded-xl bg-white text-bold-black"
                >
                  {smallTableData.map((headingName, colIndex) => (
                    <td
                      key={colIndex}
                      className={`mt-10 p-2 sm:p-3 xl:p-4 ${colIndex === 0 ? "rounded-bl-xl rounded-tl-xl" : ""} ${colIndex === heading.length - 1 ? "rounded-br-xl rounded-tr-xl" : ""}`}
                    >
                      {colIndex === heading?.length - 1 ? (
                        <div className="flex flex-row items-center justify-between gap-3">
                          {headingName === "duration[nights]" ? (
                            <>
                              {rowData.duration.nights
                                ? rowData.duration.nights
                                    ?.filter((val) => val)
                                    .join("/")
                                : rowData.duration.days
                                  ? rowData.duration.days
                                      ?.filter((val) => val)
                                      .join("/")
                                  : ""}
                            </>
                          ) : (
                            <>{rowData[headingName as keyof typeof rowData]}</>
                          )}
                          <Button
                            href={`/tour/${rowData.slug}`}
                            styles="!px-2 !py-0 !text-xs-0 !text-white sm:!px-3 sm:!py-2 sm:!text-sm md:!px-3 md:!py-1.5 lg:!px-4 xl:!text-base"
                          >
                            Book Now
                          </Button>
                        </div>
                      ) : (
                        <>
                          {headingName === "duration[nights]" ? (
                            <>
                              {rowData.duration.nights
                                ? rowData.duration.nights
                                    ?.filter((val) => val)
                                    .join("/")
                                : rowData.duration.days
                                  ? rowData.duration.days
                                      ?.filter((val) => val)
                                      .join("/")
                                  : ""}
                            </>
                          ) : (
                            <>
                              {
                                rowData[
                                  headingName.replace(
                                    /\s/g,
                                    "",
                                  ) as keyof typeof rowData
                                ]
                              }
                            </>
                          )}
                        </>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-1"></td>
                </tr>
              </React.Fragment>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default ToursTable;
