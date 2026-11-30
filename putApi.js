const express = require("express");
const app = express()
app.use(express.json())


const user = [{
    id: 1,
    name: "patel"
},
{
    id: 2,
    name: "Bob Bank"
}]


app.get("/user/:id",(req, res) => {
    const find = user.find((f) => f.id === Number(req.params.id))

    if (!find) {
        return res.status(404).send({ message: "data not found" })
    }
    res.send(find)
    // res.send(user)
});

app.put("/user/:id", (req, res) => {
    const findUser = user.find((f) => f.id === Number(req.params.id))

    if (!findUser) {
        return res.status(404).send({ message: "user not found" });
    } 
    findUser.name = req.body.name;
    res.send({ message: "data update", user: findUser })


})

app.listen(3000, () => {
    console.log("go");

})
