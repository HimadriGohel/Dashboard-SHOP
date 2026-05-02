
import { useState } from 'react';
import "./App.css"
import axios from 'axios';
function SignupPage(){

const [FormData, setFormData] = useState({name: '', email: '', password: ''});
const [isSignedUp, setIsSignedUp] = useState(false);

const postData = async (data) => {
  try {
    const response = await axios.post('http://localhost:1000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error('Error:', error);
  }
};


const handlechange = (e) =>{

  const {name , value} = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
}

const handlesubmit = async(e) =>{
  e.preventDefault();
  try{
    await postData(FormData);
    setIsSignedUp(true);
   console.log('userdata' , FormData);
  }
   catch(error){
    console.log(error)
   }
}

  return(

    <div className='hello'>
      {isSignedUp && <div className="success">Signup successfully</div>}
      {!isSignedUp && (
      <form onSubmit={handlesubmit} className='form1'>
      <h2>Enter Your Details:</h2>
      <label>Name:</label>
      <input type="type" placeholder="Name" onChange={handlechange} name='name'/>
      <br></br> <br></br>
      <label>Email:</label>
      <input type="email" placeholder="Email" onChange={handlechange} name='email'/>
      <br></br> <br></br>
      <label>password:</label>
      <input type="password" placeholder="Password" onChange={handlechange} name='password'/>
      <br></br> <br></br>
      <button type="submit">Signup</button>
      </form>
     )}
    </div>

  )
}

export default SignupPage;