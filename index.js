const express = require("express")
const cors = require("cors")
const app = express()
const port = process.env.PORT || 8000

// middleware
app.use(cors())
app.use(express.json())

const users = [
    { "id": 1, "name": "kamal", "email": "kamal@gmail.com" },
    { "id": 2, "name": "uddin", "email": "uddin@gmail.com" },
    { "id": 3, "name": "aisha", "email": "aisha@gmail.com" }
]


app.get("/", (req, res) => {
    res.send("hello express user")
})

app.get("/users", (req, res) => {
    res.send(users)
})

app.post("/users", (req, res) => {
    console.log("Data in the server", req.body)

    const newUsers = req.body
    newUsers.id = users.length + 1
    users.push(newUsers)
    
    res.send({ success: true, data: users, message: "Post is working" })
})


app.listen(port, () => {
    console.log(`Express Server is running ${port}`)
})