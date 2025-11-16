const express = require('express')
const dotenv = require('dotenv')
const { MongoClient }= require('mongodb')
const bodyparser= require('body-parser')
const cors=require('cors')

dotenv.config()

// Connection URL
const url = 'mongodb://localhost:27017';
const client= new MongoClient(url)
const dbname='password_manager'


const app = express()
const port = 3000
app.use(cors())
app.use(bodyparser.json())

client.connect();

// Get password:
app.get('/',async (req, res) => {
    const db=client.db(dbname)
    const collection = db.collection('Passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

//send password:
app.post('/',async (req, res) => {
    const password=req.body
    const db=client.db(dbname)
    const collection = db.collection('Passwords');
    const findResult = await collection.insertOne(password)   
    res.send({success:true, result:findResult})
})

//Delete password:
app.delete('/',async (req, res) => {
    const password=req.body
    const db=client.db(dbname)
    const collection = db.collection('Passwords');
    const findResult = await collection.deleteOne(password)   
    res.send({success:true, result:findResult})
})


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
