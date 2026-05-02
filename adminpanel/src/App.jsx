
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LeandingPage from "./LeandingPage"
import DashBoard from "./DashBoard"
import Login from "./LoginPage"
import Signup from "./SignupPage"


function App() {


  return (
    <Routes>
        <Route path="/" element={<Login /> } />

         <Route path="/login" element={<Login /> } />

          <Route path="/signup" element={<Signup /> } />

           <Route path="/" element={<LeandingPage /> } />

        <Route path ="/dashboard" element={<DashBoard />} />
    
    </Routes>
    
    
  )
}

export default App