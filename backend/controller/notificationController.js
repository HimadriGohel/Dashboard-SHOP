const notification = require("../model/notificationModel");

exports.getNotification =async(req,res)=>{

try{

const data =await notification.find().sort({createdAt:-1});

res.status(200).json(data);

}

catch(err){

console.log("notification error:",err);

res.status(500).json({message:err.message});

}

}
exports.markAllRead = async(req,res) =>{
  try{
    await notification.updateMany(
      {},
      {isRead:true}
    )
    res.status(200).json({
      success:true,
      message: "all notification read"
    })
  }
  catch(err){
    res.status(500).json({
      message : err.message
    })
  }
}

exports.deleteNotification = async(req,res) =>{
  try{
    const { id } = req.params;
    await notification.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Notification deleted successfully"
    })
  } catch(err) {
    console.log("notification delete error:", err);
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}