import React from "react";
import { getData } from "@/app/api/ServerSide";
import ToursTable from "@/app/components/organisms/ToursTable/ToursTable";
import { Container } from "@/app/components";

async function getAPIData() {
  try {
    const data = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/upcoming-tours`,
    );
    return data;
  } catch (error) {
    console.error("Error fetching API data:", error);
    return null;
  }
}

export default async function Page() {
  const data = await getAPIData();

  const heading = ["Date", "Tour Name", "Price"];
  const smallTableData = ["start_date", "title", "price"];
  const largeTableData = [
    "start_date",
    "end_date",
    "title",
    "duration[nights]",
    "price",
  ];
  const largeHeading = [
    "Start Date",
    "End Date",
    "Tour Name",
    "Total Nights",
    "Price",
  ];

  return (
    <div>
      {data ? (
        <Container>
          <h1 className="py-20 text-2xl uppercase text-bold-black md:text-[30px] lg:text-3xl">
            Upcoming Tours
          </h1>
          <div className="pb-10 sm:pb-16 md:hidden" suppressHydrationWarning>
            {data && (
              <ToursTable
                smallTableData={smallTableData}
                heading={heading}
                tours={data?.tours}
              />
            )}
          </div>
          <div className="hidden pb-20 md:block" suppressHydrationWarning>
            {data && (
              <ToursTable
                smallTableData={largeTableData}
                heading={largeHeading}
                tours={data?.tours}
              />
            )}
          </div>
        </Container>
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
}
