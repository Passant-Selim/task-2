const mongoose = require("mongoose");

const mongo_url = process.env.MONGO_URL;

async function dbConnection () {
    try {
        await mongoose.connect(mongo_url);
        console.log("database connected");
    } catch (error) {
        console.log(error);
    }

    
}

dbConnection()