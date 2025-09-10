const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    userName : {
        type:String,
        required: true
    },
    email : {
        type: String,
        required : true,
        unique: true

    },
    password : {
        type: String,
        required : true,
        minLength : 6
    },
    role : {
        type: String,
        enum : ['admin','buyer' , 'selller'],
    },
    mobileNumber : {
        type: Number,
        required : true,
        minLength : 10

    },


});

const User = new mongoose.model("user" , userSchema)
module.exports=User;