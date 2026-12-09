const https = require("https");

exports.handler = async function (event) {
  const qs = new URLSearchParams(event.queryStringParameters || {}).toString();
  const options = {
hostname: "www.searchapi.io",

    path: "/api/v1/search?" + qs,
    method: "GET",
    headers: { "User-Agent": "Mozilla/5.0" }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => { data += chunk; });
      res.on("end", () => {
        resolve({
          statusCode: res.statusCode,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
          },
          body: data
        });
      });
    });

    req.on("error", (err) => {
      resolve({
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: err.message })
      });
    });

    req.end();
  });
};
