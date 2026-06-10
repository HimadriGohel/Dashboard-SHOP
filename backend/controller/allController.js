
const bcrypt = require("bcryptjs");

const jwt = require('jsonwebtoken');

const model = require("../model/signupModel");
const Activity = require("../model/activityModel");

require("dotenv").config();

exports.postSignup = async (req, res) => {
  try {

   // console.log("Full Request Body:", req.body);  
    //console.log("Password:", req.body.password);  

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await model.create({
      name,
      email,
      password: hashedPassword,
      role: "user"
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

  const { email, password } = req.body;

  const user = await model.findOne({ email });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid email"
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  // console.log(isMatch);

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

  const userRole = user.role;

  try {
    await Activity.create({
      activityBy: user.name,
      action: "Login",
      status: "success"
    });
  } catch (err) {
    console.log("Activity log error:", err);
  }

  return res.status(200).json({
    success: true,
    message: "Login successful",
    token: token,
    role: userRole,

    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}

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

exports.updateusers = async(req,res) =>{
  try{

    const  { id } = req.params;
    console.log("id:" , id);
    
    const updateData = {
     name : req.body.name,
     email : req.body.email
    }

    if (req.body.address !== undefined) {
      updateData.address = req.body.address;
    }
    if (req.body.phone !== undefined) {
      updateData.phone = req.body.phone;
    }


    const updateuser = await model.findByIdAndUpdate(
      id,
      {$set :updateData },
      {
         new : true,
        runValidators: true
      }
    );

    if (!updateuser) {
      return res.status(404).json({
        message: "user not found",
        success: false
      });
    }

    try {
      await Activity.create({
        activityBy: updateuser.name,
        action: "Update User Profile",
        status: "success"
      });
    } catch (err) {
      console.log("Activity log error:", err);
    }

     res.status(200).json({
      message: "user update sucessfully",
      success : true
     })

  }catch(err){

    res.status(500).json({
      message : "user update failed",
      success : false
    })

  }
}


exports.deleteusers = async(req,res) =>{
  try{

    const { id } = req.params;
    console.log("delete id:", id);

    const deleteUser = await model.findByIdAndDelete(id);

    if(!deleteUser){
      return res.status(404).json({
        message : "user not found",
        success : false
      })
    }

    try {
      await Activity.create({
        activityBy: deleteUser.name,
        action: "Delete User",
        status: "success"
      });
    } catch (err) {
      console.log("Activity log error:", err);
    }

    res.status(200).json({
      message: "delete user successfully.",
      success : true
    })

  }catch(err){
    res.status(500).json({
      message: "failed to delete user",
      sucess : false
    })
  }
}


exports.getUserCount = async(req,res) =>{
  try{
   const count = await model.countDocuments();
   res.status(200).json({
    message: "counting",
     count : count,
     success: true
   })
  }catch(err){
    res.status(500).json({
      sucess : false,
      message: "counting not done"
    })
  }
}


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

exports.changePassword = async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;
    
    if (!userId || !oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    const user = await model.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Incorrect old password"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully"
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Failed to change password"
    });
  }
};
