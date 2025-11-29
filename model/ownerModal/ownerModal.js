const mongoose = require("mongoose");
require("dotenv").config()
const ownerSchema= mongoose.Schema({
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
    products:{
        type:Array,
        default:[]
    },
    picture:{
        type:String
    },
    gstin:{
        type:String,
        required:true
    }
},{
    timestamps:true , collection: process.env.MONGODB_OWNER_COLLECTION 
})

module.exports=mongoose.model(process.env.MONGODB_OWNER_COLLECTION,ownerSchema)