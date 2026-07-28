"use server";
export default async function getAPIData(from: string) {
  try {
    let bodyContent = JSON.stringify({
      options: {
        numPosts: {
          desktop: 6,
        },
      },
      from: from,
      num: 6,
    });

    const response = await fetch(
      "https://www.youngpioneertours.com/wp-json/sl-insta/media/feed",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Sli-Auth-Token": `${process.env.NEXT_PUBLIC_YPT_INSTAGRAM_SECRET_KEY}`,
        },
        body: bodyContent,
      },
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data: ", error);
    return [];
  }
}
