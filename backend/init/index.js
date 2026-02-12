require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to DB");

  await Listing.deleteMany({});
  await Listing.insertMany(initData.data);
  console.log("Data was initialized");

  mongoose.connection.close();
}

main().catch((err) => console.log(err));
