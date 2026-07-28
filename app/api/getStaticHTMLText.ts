async function getStaticHTMLText(url: string) {
  const headersList = {
    Accept: "*/*",
    "x-secret": `${process.env.NEXT_PUBLIC_YPT_SECRET_KEY}`,
  };
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: headersList,
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    // const text = await response.text();
    // return text;
    const text = await response.text();
    const jsonData = JSON.parse(text);
    return jsonData;

  } catch (error) {
    console.error("Error fetching API data:", error);
  }
}

export default getStaticHTMLText;
