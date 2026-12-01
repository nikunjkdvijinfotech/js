// app.js
const express=require("express")
const app=express();
app.use(express.json())
const noteModel=require("./model/note.model")

app.post("/notes",async(req,res)=>{
    const data=req.body;
    await noteModel.create({
        title:data.title,
        description:data.description
    })
    res.status(201).send({message:"note created"})
    
})

app.get("/notes",async(req,res)=>{
 const notes=await noteModel.find()
 res.status(200).send({message:"notes feteched successfully",
    notess:notes

 })
 })

  app.delete("/notes/:id",async(req,res)=>{
     const id= req.params.id
     await noteModel.findOneAndDelete({
        _id:id
     })
     res.status(200).send({message:"note delete successfully"})

    
  })

   app.patch("/notes/:id",async(req,res)=>{
       co
         nst id=req.params.id
       const description = req.body.description

       await noteModel.findOneAndUpdate({_id:id },{description:description})
        res.status(200).send({message:"note update..."})
   })


 
module.exports=app




// db.js(db folder)



const mongoose=require("mongoose");

async function connectDB(){
 await mongoose.connect("mongodb://localhost:27017/")
 console.log("connected to DB");
 
}


module.exports=connectDB




// note.model.js(model folder)

const mongoose=require("mongoose")


const noteschema= new mongoose.Schema({
    title:String,
    description:String,
})


const noteModel=mongoose.model("note",noteschema)

module.exports = noteModel;




// server.js



const app =require("./src/app");
const connectDB = require("./src/db/db");
const coonectDB=require("./src/db/db")
connectDB()




 app.listen(3000,()=>{
    console.log("server run...");
    
 }) 
