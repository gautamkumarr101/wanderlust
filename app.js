const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.get("/", (req, res) => {
  res.send("hi, I am the root");
});

app.get("/testListing", async (req, res) => {
  let sampleListing = new Listing({
    title: "My new Villa",  // ✅ fixed spelling
    description: "By the beach",
    price: 1200,
    location: "Calungat, Goa",
    country: "India",
  });

  await sampleListing.save();
  console.log("sample was saved");
  res.send("successful testing");
});

app.listen(8080, () => {
  console.log("the server is listening on port 8080");
});
