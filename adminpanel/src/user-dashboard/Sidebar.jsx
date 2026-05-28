import { BsCart3, BsFillGrid3X3GapFill,BsGrid1X2Fill} from 'react-icons/bs';
import { IoIosLogOut, IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Sidebar({ openSidebarToggle, OpenSidebar, setActiveMenu }) {

  const [role, setRole] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  useEffect(() => {
    const userRole = sessionStorage.getItem('role');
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
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
     sessionStorage.removeItem("role");
      window.location.href = "/";
    }
  };

  return (
    <aside id="sidebar" className={`${openSidebarToggle ? "sidebar-responsive" : ""} ${isCollapsed ? "sidebar-collapsed" : ""}`}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
          <BsCart3 className="icon_header" /> <span>SHOP</span>
        </div>
        {isCollapsed ? 
          <IoIosArrowForward className="arrow-toggle" style={{ cursor: 'pointer', transition: '0.3s' }} onClick={toggleSidebar}/> :
          <IoIosArrowBack className="arrow-toggle" style={{ cursor: 'pointer', transition: '0.3s' }} onClick={toggleSidebar}/>
        }
        <span className='icon close_icon' onClick={OpenSidebar}>X</span>
      </div>

      <ul className='sidebar-list'>
        <li className='sidebar-list-item'>
          <a href="#" onClick={(e) => { 
            e.preventDefault(); 
            goToDashboard(); 
          }}>
            <BsGrid1X2Fill className="icon" /> Dashboard
          </a>
        </li>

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