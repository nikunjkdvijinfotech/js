// app.js


create karna

const  express=require("express")
const app=express()
app.use(express.json())



const note=[];

app.get("/notes",(req,res)=>{
    res.send(note)
})

 app.post("/notes",(req,res)=>{
   console.log(req.body);


   // new object make , when   jare arry hoy but tema  data user  add karva hoy tyare
    const  newTitle={
     id: note.length+1,
     title: req.body.title

 }

   note.push(newTitle);
   res.status(201).send({message:"note created.."})
       
 })``


app.delete("/notes/:index",(req,res)=>{

    const index=req.params.index;
    delete note[index]
       res.status(200).send({message:"note delete...."});
})

 app.patch("/notes/:index",(req,res)=>{

    const index=req.params.index
     const  title=req.body.title
     note
     [index].title=title
    res.status(200).send({message:"note update...."})

 })

module.exports=app





 // server.js


// server ko start karna
const  app=require("./src/app")


app.listen(3000,()=>{console.log("server....");
})
