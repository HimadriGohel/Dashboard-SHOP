import 
 {BsFillBellFill, BsPersonCircle, BsJustify}
from 'react-icons/bs'

import { IoSunnyOutline } from "react-icons/io5";

import "./App.css"

function Header({OpenSidebar}) {


    const userData = localStorage.getItem("user");
    const user = userData?JSON.parse(userData):null;

    
  return (
   <header className='header'>
        <div className='menu-icon'>
            <BsJustify className='icon' onClick={OpenSidebar}/>
        </div>
        <div className='header-left'>
        </div>
        <div className='header-right'>
             <IoSunnyOutline className='icon'/>
            <BsFillBellFill className='icon'/>
            <BsPersonCircle className='icon'/>

            <span>{user?.name}</span>
        </div>
    </header>
  )
}

export default Header