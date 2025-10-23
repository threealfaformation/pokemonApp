const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const Pokemon = require("./routes/Pokemon");
const Trainer = require("./routes/Trainer");
const User = require("./routes/User");
const Zones = require("./routes/Zones");

const db = require("./config/db");
app.use(cors());
app.use(express.json());

app.use("/api/pokemon", Pokemon);
app.use("/api/trainer", Trainer);
app.use("/api/user", User);
app.use("/api/zones", Zones);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});



app.listen(3000, () => {
    console.log(`Server is running on port ${3000}`);
  });
