const express = require("express")
const app = express()
require('dotenv').config()
const port = process.env.PORT || 5000
const cors = require("cors")


app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello Roommate finder Server Site")
})
app.listen(port, () => {
    console.log("port number is :", port);
})