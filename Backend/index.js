const express = require('express');
const app = express();
const PORT = 8000;

app.use(express.urlencoded({extended: true}));  // plugins

app.listen(PORT, ()=> {console.log("Server Running on port", PORT)});