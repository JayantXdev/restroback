const mongoose=require('mongoose');
require('dotenv').config();
const Connect= async ()=>{
            try {
                   
                await mongoose.connect(process.env.MONGODB_URL)
                   
                    return console.log("Database is Connected Successfully !")
                
                } catch (error) {
                
                    return console.log("Error occur during  Connected Database:- "+error)
            
                }
}
Connect();

module.exports=mongoose.connection