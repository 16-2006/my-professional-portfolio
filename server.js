const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Resume route
app.use("/resume", express.static(path.join(__dirname, "resume")));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
