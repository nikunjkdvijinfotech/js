const express=require("express")
 const app= express()
 app.use(express.json())


 const user=[{
     id:1,
     name:"patel"
 },
{
    id:2,
    name:"bob bank"
}]


app.get("/user/:id",(req,res)=>{
    const foundUser = user.find((u) => u.id === Number(req.params.id));
     if(!foundUser){

        return res.status(404).send({message:"user not found"});

     }
     res.send(foundUser);
})

 app.listen(3000,()=>{console.log("start..");
 })
