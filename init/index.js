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
    initData.data = initData.data.map((obj) => ({...obj, owner: "68dcc78a0b5ca74c17c34ca2"}));
    await Listing.insertMany(initData.data);
    console.log("data was inisilized");
}

initDB();