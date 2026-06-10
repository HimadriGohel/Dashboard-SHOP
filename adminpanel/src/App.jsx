import './App.css'
import { Route, Routes } from 'react-router-dom'
import LeandingPage from "./LeandingPage"
import DashBoard from "./DashBoard"
import Login from "./LoginPage"
import Signup from "./SignupPage"
import Forgetpassword from './Forgetpassword'
import Resetpassword from './Resetpassword'
import DashBoard1 from '../src/user-dashboard/DashBoard1'




function App() {

  return (

    <Routes>

      <Route path="/" element={<Login />} />
      
      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/landing" element={<LeandingPage />} />

      <Route path="/dashboard" element={<DashBoard />} />

      <Route path="/users" element={<DashBoard />} />
      
      <Route path="/product" element={<DashBoard />} />

      <Route path="/addProduct" element={<DashBoard />} />
      <Route path="/orders" element={<DashBoard />} />

      <Route path = "/activity" element={<DashBoard />} />

      <Route path="/user-dashboard" element={<DashBoard1 />} />

      <Route path = "/forget-password" element = {<Forgetpassword />} />

      <Route path = "/reset-password/:token" element ={<Resetpassword/>}/>

    </Routes>

  )
}

export default App