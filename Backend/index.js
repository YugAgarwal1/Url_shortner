const express = require('express');
const { urlRouter } = require('./routes/url');
const { connectToDb } = require('./connection');
const cors = require('cors');
const app = express();
const PORT = 8000;

connectToDb('mongodb+srv://yug:Yuzi%400311@firstcluster.p0w8aqr.mongodb.net/SHORT_URL')
.then(()=>console.log("MongoDb Connected"));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));  // plugins
app.use('/url', urlRouter);

app.listen(PORT, ()=> {console.log("Server Running on port", PORT)});