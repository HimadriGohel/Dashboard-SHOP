
import Signup from "./SignupPage"
import Login from "./LoginPage"
import { useState } from "react"

export default function LeandingPage() {

  const [isLogin , setIsLogin] = useState(true);
  return (
    <>
   
   <div>
    {isLogin ? <Login /> : <Signup/>}

    <button onClick={() =>{setIsLogin(!isLogin)}}>
      {isLogin ? "Go to signup" : "go to login"}

    </button>
   </div>

    </>
  )
}


