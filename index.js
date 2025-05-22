const express = require("express")
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express()
require('dotenv').config()
const port = process.env.PORT || 5000
const cors = require("cors")

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello Roommate finder Server Site")
})




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@inventorycluster.dks3jbe.mongodb.net/?retryWrites=true&w=majority&appName=inventoryCluster`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {

        const roommatesCollection = client.db("roommate").collection("roommatesdb");

        app.post("/roommates", async (req, res) => {
            const newUser = req.body
            const result = await roommatesCollection.insertOne(newUser)
            res.send(result)
        })

        app.get("/roommates", async (req, res) => {
            const result = await roommatesCollection.find().toArray()
            res.send(result)
        })

        app.get("/roommates/latest", async (req, res) => {
            try {
                const result = await roommatesCollection.find({ availability: "Available" }).sort({ _id: -1 }).limit(6).toArray();
                res.send(result);
            } catch (error) {
                console.error("Error fetching roommates:", error);
                res.status(500).send({ error: "Internal Server Error" });
            }
        });








        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {

    }
}
run().catch(console.dir);





app.listen(port, () => {
    console.log("port number is :", port);
})