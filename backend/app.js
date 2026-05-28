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


app.use('/public', express.static('public'));

const router = require("./router/allrouter")
const Router1 = require("./router/productRouter")
const userRouter = require("./router/userRoutes")
const mailRouter = require("./router/mailRouter")
const notificationRoute = require("./router/notificationRoutes");
const activityRouter = require("./router/activityRouter");

app.use(router);
app.use(Router1);
app.use(userRouter);
app.use(mailRouter);
app.use(notificationRoute);
app.use(activityRouter);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`)
});
