export const exerciseOptions = {
  method: "GET",
  headers: {
    "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
    "x-rapidapi-host": "exercisedb.p.rapidapi.com",
  },
};

export const fetchData = async (url, options) => {
  try {
    console.log("Fetching from:", url);
    const response = await fetch(url, options);

    if (!response.ok) {
      console.error("API Error:", response.status, response.statusText);
      const errorText = await response.text();
      console.error("Error details:", errorText);
      return [];
    }

    const data = await response.json();

    console.log("API RESPONSE:", data); // DEBUG
    console.log("First item:", data[0]); // Show structure of first exercise

    return data;
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return [];
  }
};