const mongoose = require("mongoose");
require("dotenv").config()
const userSchema= mongoose.Schema({
    fullname:{
        type:String,
        required:true,
        minLength:3,
        trim:true

    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    contactno:{
        type:Number,
        required:true
    },
    cart:{
        type:Array,
        default:[]
    },
    orders:{
        type:Array,
        default:[]
    },
    picture:{
        type:String
    }
},{
    timestamps:true , collection: process.env.MONGODB_USER_COLLECTION 
})

module.exports=mongoose.model(process.env.MONGODB_USER_COLLECTION,userSchema)