const express=require('express');
const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const userModel=require('./Schemas/userSchema');
const destinationModel=require('./Schemas/destinationSchema');


//CREATING THE SERVER
const app=express();
app.use(express.json());



//API ENDPOINTS
//REGISTER ENDPOINT
app.post("/register",(req,res)=>{
    let userCred=req.body
    try
    {
        bcrypt.hash(userCred.password,10,async(err,hp)=>{
            if(hp)
            {
                userCred.password=hp;
                let data=await userModel.create(userCred)
                res.status(201).send({"message":"User Registered"})
            }
        })
    }
    catch(err)
    {
        console.log(err)
    }
})

//LOGIN ENDPOINT
app.post('/login',async(req,res)=>{
    let userCred=req.body
    try
    {
        let data=await userModel.findOne({email:userCred.email})
        if(!data){
            res.send({"message":"User Not Found"})
        }
        else
        {
            bcrypt.compare(userCred.password,data.password,(err,success)=>{
                if(!success)
                {
                    res.send("Incorrect Password")
                }
                else
                {
                    jwt.sign(userCred.email,"jessica@123",(err,token)=>{
                        if(!token)
                        {
                            res.send("Token Not Generated")
                        }
                        else
                        {
                            res.send({"message":"User Login Successful","Token":"token"})
                        }
                    })
                }
            })
        }
    }
    catch(err)
    {
        console.log(err)
    }
})

//DESTINATION ENDPOINT
app.get('/destination',async(req,res)=>{
    try
    {
        let data=await destinationModel.find()
        res.send(data)
    }
    catch(err)
    {
        console.log(err)
    }
})






//CONNECTING WITH THE DATABASE
mongoose.connect("mongodb://localhost:27017/TheHiddenAtlas")
.then(()=>console.log("Connected to Database"))
.catch((err)=>console.log(err))




//ASSIGNING THE PORT NUMBER
app.listen(2000,()=>{
    console.log("Server is Running on 2000")
})