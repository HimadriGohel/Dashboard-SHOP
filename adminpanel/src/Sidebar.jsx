import 
{BsCart3, BsGrid1X2Fill, BsFillGrid3X3GapFill, BsPeopleFill}
 from 'react-icons/bs'

 import { IoIosLogOut } from "react-icons/io";
 import "./App.css"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Sidebar({openSidebarToggle , OpenSidebar , setActiveMenu}) {
  const navigate = useNavigate();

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
    <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
         <BsCart3 className = "icon_header"/>SHOP
        </div>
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
        <a href="/product" 
        onClick={(e) => { 
        e.preventDefault(); 
        handleMenuClick('categories', '/product');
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