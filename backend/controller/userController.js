const user = require("../model/userModel");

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

