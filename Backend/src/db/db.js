// it contains logic that how server connects to database
// to connect to database we need to use mongoose package

const mongoose = require("mongoose");

const uri = process.env.DB_URI;
// postsappDB : is database name inside cluster0

// connects server to database
async function connectDB(){
    await mongoose.connect(uri);

    console.log("connected to DB");
}

module.exports = connectDB;