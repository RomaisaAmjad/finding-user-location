const axios = require("axios");

const reverseGeocode = async (lat, lon) => {
     try {
        const response = await axios.get(
          "https://nominatim.openstreetmap.org/reverse",
          {
            params: {
              format: "json",
              lat,
              lon
            },
            headers: {
              "User-Agent": "YourAppName/1.0 (your@email.com)"
            }
          }
        );
    
        const address = response.data.address;
    
        return{
          city: address.city || address.town || address.village,
          state: address.state,
          country: address.country,
          countryCode: address.country_code
        };
    
      } catch (error) {
        res.status(500).json({ error: "Reverse geocoding failed" });
      }
};

module.exports = reverseGeocode;