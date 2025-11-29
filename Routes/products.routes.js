const express=require('express')
const productController = require('../controller/product.controller')
const productRoutes=express.Router()
const checkowner= require('../middleware/checkowner')
productRoutes.post('/create',checkowner,productController.create)
productRoutes.get('/read',checkowner,productController.read)
productRoutes.delete('/delete/:productId',checkowner,productController.delete)
productRoutes.put('/update/:productId',checkowner,productController.update)

module.exports=productRoutes