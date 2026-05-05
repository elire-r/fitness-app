export const exerciseOptions = {
  method: "GET",
  headers: {
    "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
    "x-rapidapi-host": "exercisedb.p.rapidapi.com",
  },
};

export const fetchData = async (url, options) => {
  try {
    const response = await fetch(url, options);
    const data = await response.json();

    console.log("API RESPONSE:", data); // DEBUG

    return data;
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return [];
  }
};