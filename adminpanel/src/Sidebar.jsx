import 
{BsCart3, BsGrid1X2Fill, BsFillGrid3X3GapFill, BsPeopleFill, BsFillGearFill}
 from 'react-icons/bs'

 import "./App.css"

function Sidebar({openSidebarToggle , OpenSidebar , setActiveMenu}) {

   const handleMenuClick = (menu) => {

    console.log("Menu clicked:", menu);
    setActiveMenu(menu);
  
  };

  return (
    <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
      <div className="sidebar-title">
        <div className="sidebar-brand">
         <BsCart3 className = "icon_header"/> SHOP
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
        <a href="/settings" 
     onClick={(e) => { 
       e.preventDefault(); 
       handleMenuClick('settings'); 
     }}>
          <BsFillGearFill  className="icon"/>Settings
         </a>
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar