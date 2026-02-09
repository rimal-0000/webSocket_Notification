import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
     name:{
        type:String,
        required:true
     },
     email:{
        type:String,
        required:true
     },
     password:{
        type:String,
        required:true
     },
     address:{
        type:String,
        required:false
     },
     role:{
        
     }

})

export default mongoose.model("User", UserSchema)