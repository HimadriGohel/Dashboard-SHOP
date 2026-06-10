

import {BsCart3, BsGrid1X2Fill, BsPeopleFill}from 'react-icons/bs'
import { IoIosLogOut , IoIosArrowBack , IoIosArrowForward } from "react-icons/io";
import { FiActivity } from "react-icons/fi";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BiSolidMessageSquareAdd } from "react-icons/bi"

import "./App.css"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Sidebar({openSidebarToggle , OpenSidebar , setActiveMenu}) {
  const navigate = useNavigate();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () =>{
    setIsCollapsed(!isCollapsed);
  }

   const handleMenuClick = async(menu, path) => {
    console.log("Menu clicked:", menu);
    setActiveMenu(menu);
    if (path) navigate(path);
  };


  const handlelogout = async()=>{
     try{
    await axios.post('http://localhost:1000/logout');
    }catch(err){
      console.log(err);
    } finally{
      sessionStorage.removeItem("token");
      window.location.href = "/"
    }
  }

  return (
    <aside id="sidebar" className={`${openSidebarToggle ? "sidebar-responsive" : ""} ${isCollapsed ? "sidebar-collapsed" : ""}`}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
         <BsCart3 className = "icon_header"/><span>SHOP</span>
        </div>
        {isCollapsed ? 
          <IoIosArrowForward className="arrow-toggle" style={{ cursor: 'pointer', transition: '0.3s' }} onClick={toggleSidebar}/> :
          <IoIosArrowBack className="arrow-toggle" style={{ cursor: 'pointer', transition: '0.3s' }} onClick={toggleSidebar}/>
        }
        <span className='icon close_icon' onClick={OpenSidebar}>X</span>
      </div>

      <ul className='sidebar-list'>
        <li className='sidebar-list-item'>
        <a href="/dashboard" 
        onClick={(e) => { 
          e.preventDefault(); 
          handleMenuClick('dashboard', '/dashboard'); 
        }}>
          <BsGrid1X2Fill className="icon"/>Dashboard
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/users" 
        onClick={(e) => { 
       e.preventDefault(); 
       handleMenuClick('users', '/users'); 
     }}>
          <BsPeopleFill className="icon"/>Users
         </a>
        </li>


           <li className='sidebar-list-item'>
        <a href="/addProduct" 
        onClick={(e) => { 
        e.preventDefault(); 
        handleMenuClick('addproduct', '/addProduct');
     }}>
          <BiSolidMessageSquareAdd className="icon"/>Add-Products
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/product" 
        onClick={(e) => { 
        e.preventDefault(); 
        handleMenuClick('categories', '/product');
     }}>
          <MdProductionQuantityLimits className="icon"/>Products
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/orders" 
        onClick={(e) => { 
        e.preventDefault(); 
        handleMenuClick('orders', '/orders');
     }}>
          <BsCart3 className="icon"/>Orders
         </a>
        </li>


        <li className='sidebar-list-item'>
        <a href="/activity" 
        onClick={(e) => { 
       e.preventDefault(); 
       handleMenuClick('activity' , '/activity'); 
     }}>
          <FiActivity className="icon"/>Activity
         </a>       
         </li>
        <li className='sidebar-list-item'>
        <a href="/logout" 
        onClick={(e) => { 
       e.preventDefault(); 
       handlelogout('logout'); 
     }}>
          <IoIosLogOut className="icon"/>LogOut
         </a>       
         </li>
      </ul>
    </aside>

  )
}

export default Sidebar