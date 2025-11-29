const jwt=require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { handleError, handleResponse } = require("../responses/responses");
const ownerModal = require("../model/ownerModal/ownerModal");
require("dotenv").config()

const ownerController={
    create:async(req,resp)=>{
        try {
            const {fullname,email,password,gstin,contactno}=req.body;
            console.log({fullname,email,password,gstin,contactno})

            if(!fullname ||!email || !password || !gstin || !contactno) return handleResponse(resp,404,"Fields are required")
            const existinguser = await ownerModal.findOne({ email });
            if (existinguser) return handleResponse(resp,400,"Account already exists")
            const salt=await bcrypt.genSalt(10)
            const hashpassword=await bcrypt.hash(password,salt)
            const payload={fullname,contactno,email,password:hashpassword,gstin}
            await ownerModal.create(payload);
            const token = jwt.sign(payload,process.env.JSON_SECRET_KEY)
            return handleResponse(resp,201,"Admin created successfully",{token:"Bearer "+token});
        } catch (error) {
            return handleError(resp,error)          
        }
    },
    login:async(req,resp)=>{
            try {
                const { email ,password}=req.body;
                
                if(!email || !password) return handleResponse(resp,401,{message:"fields are empty"})
                    const existowner= await ownerModal.findOne({email})
                    if(!existowner) return handleResponse(resp,401,"onwer not found please register")
                    const compare = await bcrypt.compare(password,existowner.password)
                    if(!compare) return handleResponse(resp,400,"invald password")
                    const payload={id:existowner._id}
                    const token=jwt.sign(payload,process.env.JSON_SECRET_KEY)
                    return handleResponse(resp,200,"login successfully", {token:"Bearer "+token})
                    } catch (error) {
                        console.log(error)
                       return handleError(resp,error)
                    }
    }
}
module.exports=ownerController