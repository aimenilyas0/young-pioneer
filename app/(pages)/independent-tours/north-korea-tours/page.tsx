import React from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";

import getStaticHTMLText from "@/app/api/getStaticHTMLText";
import Container from "@/app/components/templates/Container/Container";

export async function generateMetadata() {
  const data = await fetch(
    `${process.env.NEXT_PUBLIC_YPT_URL}/independent-tours`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Secret": `${process.env.NEXT_PUBLIC_YPT_SECRET_KEY}`,
      },
      cache: "no-store",
    },
  ).then((res) => res.json());

  return {
    openGraph: {
      // title: data && data?.seo_data[0]["twitter:card"],
      description: data && data?.seo_data[0]["og:description"],
      // url: data && data?.seo_data[0]["twitter:card"],
      siteName: data && data?.seo_data[0]["og:site_name"],
      updatedTime: data && data?.seo_data[0]["og:updated_time"],
      images: [
        {
          url: data && data?.seo_data[0]["og:image:secure_url"],
          width: data && data?.seo_data[0]["og:image:width"],
          height: data && data?.seo_data[0]["og:image:height"],
          alt: data && data?.seo_data[0]["og:image:alt"],
          type: data && data?.seo_data[0]["og:image:type"],
        },
      ],
      locale: data && data?.seo_data[0]["og:locale"],
      type: "website",
    },
    twitter: {
      card: data && data?.seo_data[0]["twitter:card"],
      title: data && data?.seo_data[0]["twitter:title"],
      description: data && data?.seo_data[0]["twitter:description"],
      images: data && data?.seo_data[0]["twitter:image"],
      label1: data && data?.seo_data[0]["twitter:label1"],
      label2: data && data?.seo_data[0]["twitter:label2"],
      data1: data && data?.seo_data[0]["twitter:data1"],
      data2: data && data?.seo_data[0]["twitter:data2"],
    },
    article: {
      publishedTime: data && data?.seo_data[0]["article:published_time"],
      modifiedTime: data && data?.seo_data[0]["article:modified_time"],
    },
    fb: {
      appId: data && data?.seo_data[0]["fb:app_id"],
    },
  };
}

const IndependentTours = async () => {
  function wrapTablesInDiv(htmlString: string): string {
    const openingTag =
      '<div class="independent-tours-content-table-container">';
    const closingTag = "</table></div>";
    const modifiedHtmlString = htmlString.replace(/<table[^>]*>/g, (match) => {
      return `${openingTag}${match}`;
    });

    const finalHtmlString = modifiedHtmlString.replace(
      /<\/table>/g,
      closingTag,
    );
    return finalHtmlString;
  }

  const content = await getStaticHTMLText(
    `${process.env.NEXT_PUBLIC_YPT_URL}/independent-tours`,
  );
  const page_content = DOMPurify.sanitize(content.page_content as string);
  const modified_page_content = wrapTablesInDiv(page_content);

  return (
    <div className="max-h-max w-full bg-zinc-100">
      {content ? (
        <Container>
          {content && (
            <div className="tours-container flex flex-col gap-y-3 pb-28">
              <Image
                src={content.page_header_image}
                alt="human"
                width={1000}
                height={1000}
                className="h-full w-full object-contain"
              />
              <h1 className="text-2.5xl font-medium uppercase leading-10 text-neutral-900 xs:text-3xl">
                {content.page_title}
              </h1>
              <div className="tours-content-container flex flex-col gap-y-3">
                {parse(modified_page_content)}
              </div>
            </div>
          )}
        </Container>
      ) : (
        <p className="py-96 text-center font-bold text-rose-500">Loading...</p>
      )}
    </div>
  );
};

export default IndependentTours;
