
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DARK DEVIL HAJI_MD Backend Online");
});

app.get("/status", (req, res) => {
  res.json({
    status: "ONLINE",
    bot: "DARK DEVIL HAJI_MD",
    pairing: "BACKEND READY"
  });
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("DARK DEVIL Backend Started");
});
