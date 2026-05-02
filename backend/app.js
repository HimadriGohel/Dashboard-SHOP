const express = require("express");
const cors = require('cors');
const app = express();

require('dotenv').config();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:1000'], // dono ports allow karo
  credentials: true
}));

const connectDb = require("./db");
connectDb();

app.use(express.urlencoded({extended : true}));
app.use(express.json());

const router = require("./router/allrouter")

app.use(router);

const port = process.env.PORT;

app.listen(port , ()=>{
  console.log(`server is running on http://localhost:${port}`)
});
