const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");
console.log(passportLocalMongoose);

const userSchema = new Schema({
    email :{
        type :String,
        required: true
    }
})

userSchema.plugin(passportLocalMongoose); //default created username and password either you define or not define
module.exports = mongoose.model("User", userSchema);