const express = require("express");
const axios = require("axios");
const cors = require("cors");
const reverseGeocode = require("./middleware/reverse-geocoding");

const app = express();
app.use(cors());

app.get("/api/reverse-geocode", async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: "Latitude and longitude required" });
  }

  try {
    const result = await reverseGeocode(lat, lon);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Reverse geocoding failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
