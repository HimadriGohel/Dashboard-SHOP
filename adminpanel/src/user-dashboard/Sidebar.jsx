import { BsCart3, BsFillGrid3X3GapFill } from 'react-icons/bs';
import { IoIosLogOut } from "react-icons/io";
import { CgMenu } from "react-icons/cg";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Sidebar({ openSidebarToggle, OpenSidebar, setActiveMenu }) {

  const [role, setRole] = useState('');
  const navigate = useNavigate();


  useEffect(() => {
    const userRole = localStorage.getItem('role');
    setRole(userRole || '');
  }, []);

  const handleMenuClick = (menu) => {
    console.log("Menu clicked:", menu);
    setActiveMenu(menu);
  };

  const goToDashboard = () => {
    if (role === 'user') {
      navigate('/user-dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  const handlelogout = async () => {
    try {
      await axios.post('http://localhost:1000/logout');
    } catch (err) {
      console.log(err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      window.location.href = "/";
    }
  };

  return (
    <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
          <BsCart3 className="icon_header" /> SHOP
          <CgMenu />
        </div>
        <span className='icon close_icon' onClick={OpenSidebar}>X</span>
      </div>

      <ul className='sidebar-list'>
        {/* <li className='sidebar-list-item'>
          <a href="#" onClick={(e) => { 
            e.preventDefault(); 
            goToDashboard(); 
          }}>
            <BsGrid1X2Fill className="icon" /> Dashboard
          </a>
        </li> */}

        <li className='sidebar-list-item'>
          <a href="/categories" 
            onClick={(e) => { 
              e.preventDefault(); 
              handleMenuClick('categories');
            }}>
            <BsFillGrid3X3GapFill className="icon" /> Products
          </a>
        </li>

        <li className='sidebar-list-item'>
          <a href="#" 
            onClick={(e) => { 
              e.preventDefault(); 
              handlelogout(); 
            }}>
            <IoIosLogOut className="icon" /> Logout
          </a>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;