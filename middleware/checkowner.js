const jwt = require("jsonwebtoken");
require("dotenv").config();
const { handleResponse, handleError } = require("../responses/responses");
const ownerModal = require("../model/ownerModal/ownerModal");
const bcrypt= require('bcrypt')

const checkowner = async (req, resp, next) => {
  
  try {


    const authHeader = req.header("Authorization");
    
    if (!authHeader?.startsWith("Bearer ")) return handleResponse(resp, 401, "token is required");
    
    const token = authHeader.split(" ")[1];
    
    const { id,rawToken } = jwt.verify(token, process.env.JSON_SECRET_KEY);
    
    const owner = await ownerModal.findById(id).select("-password");
    
    if (!owner) return handleResponse(resp, 401, "Unauthorized owner");

    if (!owner.tokenVersion) return handleResponse(resp, 401, "Token not found");

    await bcrypt.compare(rawToken,owner.tokenVersion)

    req.owner = owner;
    next();
  } catch (error) {
    return handleError(resp, error);
  }
};
module.exports = checkowner;
