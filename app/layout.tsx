import { Header, Footer, HomePageBookNow } from "./components";
import { getData } from "./api/ServerSide";
import { MyProvider } from "./context/context";

import "./globals.css";
import "swiper/css";
import "swiper/css/pagination";
import BookTour from "./components/organisms/BookTour/BookTour";

async function getHeaderData() {
  try {
    const header = await getData(
      `${process.env.NEXT_PUBLIC_YPT_URL}/header-menu-items`,
    );
    return header;
  } catch (error) {
    console.error("Error fetching API data:", error);
    return [];
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const header = await getHeaderData();

  return (
    <html lang="en">
      <body>
        <Header transparent header={header} />
        <BookTour/>
        <main>
          <MyProvider>{children}</MyProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
