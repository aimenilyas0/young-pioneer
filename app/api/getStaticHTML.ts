async function getStaticHTML(url: string) {
  const headersList = {
    Accept: "*/*",
    "x-secret": "x-secret-1000",
    "Content-Type": "text/html",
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

    const data = await response.text();

    return data;
  } catch (error) {
    console.error("Error fetching API data:", error);
  }
}

export default getStaticHTML;
