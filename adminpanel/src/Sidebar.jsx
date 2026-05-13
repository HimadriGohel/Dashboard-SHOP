import 
{BsCart3, BsGrid1X2Fill, BsFillGrid3X3GapFill, BsPeopleFill}
 from 'react-icons/bs'

 import { IoIosLogOut } from "react-icons/io";
 import { CgMenu } from "react-icons/cg";
 import "./App.css"
import axios from 'axios';

function Sidebar({openSidebarToggle , OpenSidebar , setActiveMenu}) {

   const handleMenuClick = async(menu) => {
    console.log("Menu clicked:", menu);
    setActiveMenu(menu);
  
  };

  const handlelogout = async()=>{
     try{
    await axios.post('http://localhost:1000/logout');
    }catch(err){
      console.log(err);
    } finally{
      localStorage.removeItem("token");
      window.location.href = "/"
    }
  }

  return (
    <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
         <BsCart3 className = "icon_header"/> SHOP &nbsp; &nbsp; &nbsp; &nbsp;  &nbsp;  &nbsp; &nbsp; 
         <CgMenu />
        </div>
        <span className='icon close_icon' onClick={OpenSidebar}>X</span>
      </div>

      <ul className='sidebar-list'>
        <li className='sidebar-list-item'>
        <a href="/dashboard" >
          <BsGrid1X2Fill className="icon"/>Dashboard
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/users" 
        onClick={(e) => { 
       e.preventDefault(); 
       handleMenuClick('users'); 
     }}>
          <BsPeopleFill className="icon"/>Users
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/categories" 
        onClick={(e) => { 
        e.preventDefault(); 
        handleMenuClick('categories');
     }}>
          <BsFillGrid3X3GapFill className="icon"/>Products
         </a>
        </li>

        <li className='sidebar-list-item'>
        <a href="/logout" 
        onClick={(e) => { 
       e.preventDefault(); 
       handlelogout('logout'); 
     }}>
          <IoIosLogOut  className="icon"/>LogOut
         </a>
        </li>
      </ul>
    </aside>

  )
}

export default Sidebar