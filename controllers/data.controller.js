const cache = require("../utils/cache.utils.js");
const { fetchDataFromDB } = require("../utils/fetchData.utils.js");

const getData = async (req, res) => {
  try {
    const cacheKey = "myData";
    const cachedData = cache.get(cacheKey);
    if (!cachedData) {
      console.log("Data not found in cache!");
      console.log("Fetching Data from DB!");
      const freshData = fetchDataFromDB();
      cache.set(cacheKey, freshData);
      return res.json(freshData);
    } else {
      console.log("Serving data from cache!");
      return res.json(cachedData);
    }
  } catch (error) {
    console.log("Error fetching data => ", error);
  }
};

module.exports = { getData };
