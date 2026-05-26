const user = require("../model/userModel");
const signupmodel = require("../model/signupModel")
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");

exports.addUser = async(req,res) =>{

 try{
  const {name , email, password , role} = req.body

  // console.log(req.body);

  const genereateId = "CUST-"+ Date.now();
  console.log(genereateId);

  const finalRole = (role === "superadmin") ? "superadmin" : "user";

  console.log(finalRole);

  const newUser = new user({
    customerId: "CUST-" + Date.now(),
    name: req.body.name,
    email: req.body.email,
    password : req.body.password,
    role:finalRole
});

console.log(newUser);

  await newUser.save();
  res.status(201).json({ message: "User added!", user: newUser });
 }

 catch(err){
  res.status(500).json({ err: err.message });
  }
 }  


 // for the forget password email process

exports.forgetPassword = async(req,res) =>{
  try{
    const {email} = req.body;
    const User1 = await signupmodel.findOne(
      {
        email : req.body.email
      });

    console.log(User1);

    if(!User1){
     return res.status(404).json({
        message: "User not Found"
      })
    }
    const token = crypto.randomBytes(32).toString("hex");

    User1.resetToken = token;

    //10 minute expire

    User1.resetTokenExpire = Date.now() + 10*60*1000;
    await  User1.save();
    

    const transporter = nodemailer.createTransport({
      service : "gmail",
      auth:{
        user : process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }

    });

    const resetLink =`http://192.168.1.46:5173/reset-password/${token}`;

    await transporter.sendMail({
      from : process.env.EMAIL_USER,
      to : email,
      subject : "Reset Password",
      html :
      `<h3>Reset password</h3>
      <p>click below link</p>
      <a href="${resetLink}">Reset Password</a>
      <p> Expire in the 10 minutes </p>
      `
    })
    res.json({
      message: "Reset email sent"
    });

  }
  catch(err){
    res.status(500).json({
      message : err.message
    });
  }
}



exports.resetPassword = async(req,res) =>{

  try{

  const {token , password} = req.body;
  const User = await signupmodel.findOne({
    resetToken : token,
    resetTokenExpire : {
      $gt : Date.now()
    }
  })
  if(!User){
    return res.status(400).json({
      message: "Link expired"
    })
  }

  const hash = await bcrypt.hash(password , 10);
  User.password = hash;
  User.resetToken = undefined;
  User.resetTokenExpire = undefined;

  await User.save();

  res.status(200).json({
    message: "password reset Successfully"
  })
} catch(err){
  res.status(500).json({
    message : err.message
  })
}
}
