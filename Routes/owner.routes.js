const express=require('express')
const ownerRoutes=express.Router()
const ownerController = require('../controller/owner.controller')

ownerRoutes.get('/',(req,resp)=>(resp.status(200).json({message:"Server Health is okay"})))
ownerRoutes.post('/create',ownerController.create)
ownerRoutes.post('/login',ownerController.login) 

module.exports= ownerRoutes