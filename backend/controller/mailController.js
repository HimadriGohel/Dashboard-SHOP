const transporter = require("../config/mailConfig");

exports.sendwelcomeemail = async(req,res) =>{
  const {email , name} = req.body;

  if(!email || !name){
    res.status(400).json({
      error: 'Missing email or name parameter'
    });

  }
  const mailOptions = {
    from: `"App Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Welcome to Our Platform!',
    html: `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h2>Welcome, ${name}!</h2>
        <p>Thanks for creating an account. We are thrilled to have you onboard.</p>
      </div>
    `  };

   try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Welcome email sent successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};




