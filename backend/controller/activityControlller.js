const Activity = require("../model/activityModel");

//createActivity

exports.createActivity = async(req,res) =>{

  try{
    const {activityBy, action , status} = req.body

    const newActivity = await Activity.create({
      activityBy,
      action,
      status
    });

    res.status(200).json({
      success : true,
      data: newActivity
    });
  }
  catch(err){
    res.status(500).json({
     success : false,
     message : err.message
    });
  }
}


//getactivity

exports.getAllActivity = async (req, res) => {
  try {

    const activity = await Activity.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: activity.length,
      data: activity,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


exports.deleteActivity = async(req,res) =>{
  try{
    const {id} = req.params;
    console.log("delete id" , id);

    const deleteactivity = await Activity.findByIdAndDelete(id);

    if(!deleteactivity){
      res.status(401).json({
        message: "Activity Not Found",
        success : false
      });
    }

    res.status(200).json({
     message : "delete Activity Successfully",
     success : true
    })

  }catch(err){
    res.status(500).json({
      message:"failed to delete activity",
      success : false
    })
  }
}
  
