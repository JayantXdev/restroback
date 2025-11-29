const express= require('express')
const app=express();
require("dotenv").config();
const connection= require('./config/mongooseConnection')
const userRoutes =require('./Routes/user.routes')
const ownerRoutes =require('./Routes/owner.routes')
const cookieParser=require('cookie-parser')
const path =require('path');
const productRoutes = require('./Routes/products.routes');
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))
app.set("view engine","ejs")

 
app.use('/user',userRoutes);
app.use('/owner',ownerRoutes);
app.use('/product',productRoutes);
app.listen(process.env.PORT || 3000,()=>(console.log("Server is started at: "+process.env.PORT)))
