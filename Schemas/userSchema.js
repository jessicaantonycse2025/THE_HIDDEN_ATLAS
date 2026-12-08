const mongoose=require('mongoose');

let userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"NAME FIELD IS MANDATORY"],
        minlength:[3,"MINIMUM 3 CHARS NEEDED"]
    },
    age:{
        type:Number,
        required:[true,"AGE FIELD IS MANDATORY"],
        min:[15,"MINIMUM AGE IS 15"]
    },
    email:{
        type:String,
        required:[true,"EMAIL FIELD IS MANDATORY"],
        unique:[true,"EMAIL ALREADY REGISTERED"]
    },
    password:{
        type:String,
        required:[true,"PASSWORD FIELD IS MANDATORY"],
        minlength:[7,"MINIMUM 7 CHARS NEEDED"]
    }
},{timestamps:true})



let userModel=mongoose.model("explorers",userSchema);

module.exports=userModel;