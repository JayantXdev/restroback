const jwt=require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { handleError, handleResponse } = require("../responses/responses");
require("dotenv").config()
const userModal=require('../model/userModal/userModal')
const crypto = require('crypto')


const create = async(req,resp)=>{
        try {
            const {fullname,email,password,contactno}=req.body;
            if(!fullname ||!email || !password  || !contactno) return handleResponse(resp,404,"Fields are required")
            const existinguser = await userModal.findOne({ email });
            if (existinguser) return handleResponse(resp,400,"Account already exists")
            const salt=await bcrypt.genSalt(10)
            const hashpassword=await bcrypt.hash(password,salt)
            const payload={fullname,contactno,email,password:hashpassword}
            await userModal.create(payload);
            const token = jwt.sign(payload,process.env.JSON_SECRET_KEY)
            return handleResponse(resp,201,"Admin created successfully",{token:"Bearer "+token});
        } catch (error) {
            return handleError(resp,error)          
        }
    }


const login = async(req,resp)=>{
            try {
                const { email, password}=req.body;
                
                if(!email || !password) return handleResponse(resp,401,{message:"fields are empty"})
                    const existuser= await userModal.findOne({email})
                    if(!existuser) return handleResponse(resp,401,"onwer not found please register")
                    const compare = await bcrypt.compare(password,existuser.password)

                    const rawToken= crypto.randomBytes(8).toString('hex')
                    
                    const HashedRawTokenVersion =  bcrypt.hash(rawToken,10)

                    existuser.tokenVersion= HashedRawTokenVersion

                    await existuser.save()


                    if(!compare) return handleResponse(resp,400,"invald password")
                    const payload={id:existuser._id, rawToken:rawToken}

                    
                    const token=jwt.sign(payload,process.env.JSON_SECRET_KEY)
                    return handleResponse(resp,200,"login successfully", {token:"Bearer "+token})
                    } catch (error) {
                        console.log(error)
                       return handleError(resp,error)
                    }
    }


module.exports= {  login, create }