import express from 'express'
import mongoose from 'mongoose'
import User from './models/model.js'
const app=express()
app.use(express.json());
async function toconn(){
    try{
        await mongoose.connect('mongodb://localhost:27017/')
        console.log("connected to db")
    }
    catch(error){
        console.log(error)
    }
}
toconn()
app.get('/',(req,res)=>{
    res.send("correct get request");
})

app.post('/',async(req,res)=>{
    await makeuser(req.body.name)
    res.send({message:"user created"})
})
app.listen(8000,()=>{
    console.log("listening on port 8000")})

async function makeuser(naam){
    const newUser = new User({ name:`${naam}`});
    await newUser.save();   
}


