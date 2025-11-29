const express=require('express')
const userController = require('../controller/user.controller')
const userRoutes=express.Router()

userRoutes.get('/',(req,resp)=>(resp.status(200).json({message:"Server Health is okay"})))
userRoutes.post('/create',userController.create)
userRoutes.post('/login',userController.login)

module.exports= userRoutes