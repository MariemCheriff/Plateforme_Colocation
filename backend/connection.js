const mongoose=require("mongoose")

const uri="mongodb+srv://louay:63RvsNxqx5QVBmc4@binomi.9otmvgd.mongodb.net/binomi-DB"

const connectDB=async ()=>{
    try{
        await mongoose.connect(uri)
        console.log("Connected to MongoDB.")
    }
    catch(err){
        console.log(err)
    }
}

module.exports=connectDB