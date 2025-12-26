const express = require("express");
const mongoose = require("mongoose");
const app = express();
const userRoutes = require("./routes/userRoutes");
const PORT = 3000;

app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://gunjanv0909_db_user:4xmVxTK1NNSMdcMk@testdata.aa6idco.mongodb.net/?appName=testData"
  )
  .then(() => console.log("Databse Connected!"))
  .catch((error) => console.log("Error while connecting to database", error));
app.use("/api", userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} `);
});
