const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main().then(res=>{
    console.log("connected to db");
}).catch(err=>{
    console.log(err);
})

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDb= async ()=>{
   await Listing.deleteMany({ });
   initData.data = initData.data.map((obj)=>({...obj,owner:"68e8ef4e67f93c0a1faff5a5"}));
   await Listing.insertMany(initData.data);
   console.log("data was initialised");
}

initDb();