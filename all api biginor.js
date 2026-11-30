// const express = require('express');
// const app = express();

// app.get('/', (req, res) => res.send('Server is running'));

// app.listen(3000, () => console.log('Server running on port 3000'));


// const express=require("express")
// const app=express();
// const port=3000;

//  app.get("/",(req,res)=>
// {
//     res.send("hello express");
// });

// app.listen(port,()=>{
//     console.log("server runnig on port 3000");

// })


// const express=require("express");
//  const app=express();
//  app.use(express.json());

//   app.get("/user",(req,res)=>{
//     res.json([{id:1 ,name:"patel"},{id:2, name:"shiva"}])
//   });

//   app.listen(3000,()=>{console.log("on");
//   })




// const express = require("express")
// const app = express()
// app.use(express.json());

// app.get("/user", (req, res) => {
//     res.json([{ id: 1, name: "patel" }, { id: 2, name: "bob Bank" }])
// })

// app.get("/user/:id", (req, res) => {
//     const userId = req.params.id;
//     res.json(`requset user id :: ${userId}`);
// });

// app.get("/search", (req, res) => {
//     const search = req.query.q;
//     res.send(` your search for :: ${search}`);

// })
// app.post("/user",(req,res)=>{
//     const newUser=req.body;
//     res.status(201).send({message:"User created" ,user: newUser});
// });


// app.listen(3000, () => {
//     console.log("server on");
// })






const express = require("express")
const app = express();
app.use(express.json());



const user = [
    { id: 1, name: "patel" },
    { id: 2, name: "bob bank" }
];


app.get("/user", (req, res) => {
    res.send(user);
});


 app.post("/user",(req,res)=>{

    const newUser={
        id:user.length+1,
        name:req.body.name
    }
    user.push(newUser);
    res.status(201).send({messagge:"user CREATED",user: newUser});
 });


app.listen(3000, () => {
    console.log("start...")
})
