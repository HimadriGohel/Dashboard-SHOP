
require('dotenv').config();

console.log("ENV TEST:", process.env.RAZORPAY_ID_KEY);
console.log("Current Dir:", process.cwd());

const express = require("express");
const cors = require('cors');
const app = express();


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
const orderRouter = require("./router/orderRouter");
const paymentRouter = require("./router/paymentRouter")
const authMiddleware = require("./middlwware/authMiddleware");


app.use((req, res, next) => {
  const publicRoutes = [
    '/login', 
    '/signup', 
    '/forget-password', 
    '/reset-password',
    '/add-user' 
  ];

  if (
    publicRoutes.includes(req.path) || 
    req.path.startsWith('/public') ||
    req.method === 'OPTIONS'
  ) {
    return next();
  }

  return authMiddleware(req, res, next);
});

app.use(router);
app.use(Router1);
app.use(userRouter);
app.use(mailRouter);
app.use(notificationRoute);
app.use(activityRouter);
app.use(orderRouter);
app.use(paymentRouter);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`)
});
