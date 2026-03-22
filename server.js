const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = 3000;

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // Limit each IP to 5 requests per windowMs
  message: "Too many requests. Try again after 1 minute.",
});

app.use(limiter);

app.get("/api", (req, res) => {
  res.json({
    message: "API request successful",
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + "http://localhost:" + PORT);
});
