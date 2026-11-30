const express=require("express")
const app=express()
 app.use(express.json());


const user=[{
     id:1,
     name:"patel"
 },
{
    id:2,
    name:"bob bank"
}]



  app.get("/user/:id",(req,res)=>{
    const find=user.find((u)=>u.id===Number(req.params.id))

    if(!find){
        return res.status(404).send({message:"data not found"})
    }
    res.send(find)

  })

  app.delete("/user/:id",(req,res)=>{
    const index=user.findIndex((e)=>e.id===Number(req.params.id));

    if(index===-1){
        return res.status(404).send({message:" user not found"})
    }
    const de=user.splice(index,1);
    res.send({message:"user delete...", user:de[0]})

  })
   app.listen(300,()=>{
    console.log("run...");
    
   })
