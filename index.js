const express = require("express")
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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


         // name database
        const roommatesCollection = client.db("roommate").collection("roommatesdb");

// post in database
        app.post("/roommates", async (req, res) => {
            const newUser = req.body
            newUser.like = 0;
            const result = await roommatesCollection.insertOne(newUser)
            res.send(result)
        })

        // get from database

        app.get("/roommates", async (req, res) => {
            const result = await roommatesCollection.find().toArray()
            res.send(result)
        })
         // single data gate from database
        app.delete("/roommates/:id", async (req, res) => {
            const id = req.params.id
            const filter = { _id: new ObjectId(id) }
            const result = await roommatesCollection.deleteOne(filter)
            res.send(result)
        })
        app.get("/roommates/:id", async (req, res) => {
            const id = req.params.id
            const filter = { _id: new ObjectId(id) }
            const result = await roommatesCollection.findOne(filter)
            res.send(result)
        })
        app.put("/roommates/:id", async (req, res) => {
            const id = req.params.id
            const filter = { _id: new ObjectId(id) }
            const query = req.body
            const updateDoc = {
                $set: query
            }
            const options = { upsert: true };
            const result = await roommatesCollection.updateOne(filter, updateDoc, options)
            res.send(result)
        })

        app.post("/roommates/:id/like", async (req, res) => {
            const id = req.params.id;
            const filter = { _id: new ObjectId(id) };

            try {
                const post = await roommatesCollection.findOne(filter);
                if (!post) return res.status(404).json({ message: "Post not found" });

                const updatedLikes = (post.like || 0) + 1;

                const updateDoc = {
                    $set: { like: updatedLikes }
                };

                const result = await roommatesCollection.updateOne(filter, updateDoc);
                res.send({ like: updatedLikes });
            } catch (error) {
                res.status(500).json({ error: "Failed to update like" });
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