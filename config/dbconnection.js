const mongoose = require ("mongoose");

const dbconnection = async () => {
    try {
        // await mongoose.connect("mongodb://localhost:27017/Newdb");
        await mongoose.connect("mongodb+srv://spmohanrajking1998_db_user:king123@jwtjs.7wpfzwq.mongodb.net/?retryWrites=true&w=majority&appName=JWTJS");
     
        console.log("DB connected successfully!");

    }
    catch(err) {

        console.error("DB connection error:", err);
    }  
};

module.exports = dbconnection;
