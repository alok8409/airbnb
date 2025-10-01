const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js"); 

mongoose.connect('mongodb://localhost:27017/wanderLust', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("Connected to db"))
  .catch((err) => console.log("DB connection error:", err));

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "68dd5bebff44466e2a0bf15b"}));
    await Listing.insertMany(initData.data);
    console.log("data was inisilized");
}

initDB();