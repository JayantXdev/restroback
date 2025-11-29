const mongoose=require('mongoose')
require("dotenv").config()
const productSchema= mongoose.Schema(
    {
        ownerid:{
            type:mongoose.Schema.Types.ObjectId,
            ref:process.env.MONGODB_OWNER_COLLECTION,
            required:true
        },
        image:{
            type:String,
            required:true
        },
        name:{
            type:String,
            required:true,
            minLength:3,
            trim:true

        },
        price:{
            type:Number,
            required:true
        },
        discount:{
            type:Number,
            default:0
        },bgcolor:{
            type:String
        },pannelcolor:{
            type:String
        },textcolor:{
            type:String
        }
    },{timestamps:true , collection: process.env.MONGODB_PRODUCT_COLLECTION }
)
module.exports=mongoose.model(process.env.MONGODB_PRODUCT_COLLECTION, productSchema)