
const bcrypt = require("bcryptjs");

const jwt = require('jsonwebtoken');

const model = require("../model/signupModel")

require("dotenv").config();

exports.postSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await model.create({
      name,
      email,
      password: hashedPassword
    });

    return res.status(200).json({
      success: true,
      message: "Signup successful"
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Error inserting data"
    });
  }
};

exports.postLogin = async (req, res) => {

  console.log(req.body);
  try {
    const { email, password } = req.body;

    const user = await model.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log(isMatch);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    console.log(token);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: token
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

exports.getUsers = async (req, res) => {

  try {

    const users = await model.find();
    return res.status(200).json({
      message: "welcome",
      users
    });
 
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "server error" });
  }
};


exports.logoutprocess = async(req,res) =>{
  try{
      res.status(200).json({
        success: true,
        message: "successfully logged out"
      })
  }
  catch(err){
   res.status(500).json({
    sucess: false,
    message: "Logout failed"
   })
  }
} 


