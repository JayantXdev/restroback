const handleResponse=(resp,status,message,data=null)=>resp.status(status).json({message,data})
const handleError=(resp,err=null)=>resp.status(500).json({message:"Internal Server Error",err})

module.exports={handleError,handleResponse}