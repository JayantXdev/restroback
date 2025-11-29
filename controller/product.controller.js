const productModal=require('../model/productModal/productModal')
const ownerModal=require('../model/ownerModal/ownerModal');
const { handleResponse, handleError } = require('../responses/responses');
const { default: mongoose } = require('mongoose');

const productController={
    create:async(req,resp)=>{
        try {
                const { image,name,price,discount,bgcolor,pannelcolor,textcolor}=req.body;
                if(!image) return handleResponse(resp,401,"image is required");
                if(!name) return handleResponse(resp,401,"name is required");
                if(!price) return handleResponse(resp,401,"price is required");
                if(price<0) return handleResponse(resp,401,"price is invalid");

                const payload={ "ownerid":req.owner._id,image,name,price,discount,bgcolor,pannelcolor,textcolor}
                const product=await productModal.create(payload)
                await ownerModal.findByIdAndUpdate(req.owner._id,{ $push: { products: product._id } },{ new: true });
                
                return handleResponse(resp,200,"Product Created successfully ! ")
        } catch (error) {
            return handleError(resp,error)
        }
    },
    read:async(req,resp)=>{
        try {

                const {  name, brand, color, sizes } = req.query

                let filterPayload={}


                if(name){

                    filterPayload.name=name
                }
                
                if(brand){
                    
                    filterPayload.name=name
                }
                
                if(color){

                    filterPayload.color=color
                }


                if(sizes){

                        filterPayload.sizes=sizes
                }

                // if any of these query comes we get all filter data 

                // if not any query comes we get all data because of {} if you know you know 


                const products=await productModal.find(filterPayload);
                if(!products || products.length===0) return handleResponse(resp,401,"product list is empty")
                return handleResponse(resp,200,"Product fetched successfully ! ",products)
        } catch (error) {
            return handleError(resp,error)
        }
    },
    delete:async(req,resp)=>{
        try {
            const {productId} = req.params
                if(!productId || !mongoose.isValidObjectId(productId)) return handleResponse(resp,404,"Invalid Product Id")
          const existingProduct = await productModal.findOne({_id:productId,ownerid:req.owner._id})
          if(!existingProduct) return handleResponse(resp,404,"This product is not exists in your list.")
            const updatedOwner = await ownerModal.findByIdAndUpdate(req.owner._id,{ $pull: { products: existingProduct._id } },{ new: true });
          if (!updatedOwner) return handleResponse(resp, 404, "Failed to update owner products");
            await productModal.deleteOne({_id:productId,ownerid:req.owner._id})
          return handleResponse(resp,200,"Product deleted successfully ! ")
        } catch (error) {
            console.log(error)
            return handleError(resp,error)
        }
    },
    update:async(req,resp)=>{
        try {
            const {productId} = req.params
            if(!productId || !mongoose.isValidObjectId(productId)) return handleResponse(resp,404,"Invalid Product Id")
            const existingProduct = await productModal.findOne({_id:productId,ownerid:req.owner._id})
            if(!existingProduct) return handleResponse(resp,404,"This product is not exists in your list.")
          
            const { name,price,discount,bgcolor,pannelcolor,textcolor}=req.body;

            const updatePayload={}
                
            if(name){
                updatePayload.name=name
            }
            if(price){
                updatePayload.price=price
            }
            if(discount){
                updatePayload.discount=discount
            }
            if(bgcolor){
                updatePayload.bgcolor=bgcolor
            }
            if(pannelcolor){
                updatePayload.pannelcolor=pannelcolor
            }
            if(textcolor){
                updatePayload.textcolor=textcolor
            }

            await productModal.findByIdAndUpdate(productId,updatePayload,{
                new: true,      
    runValidators: true
            })
            
          return handleResponse(resp,200,"Product updated successfully ! ")
        } catch (error) {
            console.log(error)
            return handleError(resp,error)
        }
    }

}
module.exports=productController