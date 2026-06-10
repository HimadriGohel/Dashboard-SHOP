import {
  BsPersonCircle,
  BsJustify
} from "react-icons/bs";

import {
  IoSunnyOutline,
  IoMoonOutline
} from "react-icons/io5";

import { FaCartShopping } from "react-icons/fa6";

import "./App.css";


function Header({
  OpenSidebar,
  darkMode,
  setDarkMode,
  setActiveMenu,
  setIsCartOpen,
  cartCount
}) {

  const userData = sessionStorage.getItem("user");

  const user =
    userData
      ? JSON.parse(userData)
      : null;


      const handlecardproduct = () =>{
        if (setIsCartOpen) {
          setIsCartOpen(true);
        }
      }


  return (

    <header className="header">

      <div className="menu-icon">

        <BsJustify
          className="icon"
          onClick={OpenSidebar}
        />

      </div>


      <div className="header-left"></div>
      <div className="header-right">

        <div style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={handlecardproduct}>
           <FaCartShopping className="icon_header" />
           {cartCount > 0 && (
             <span style={{ 
              position: 'absolute', 
              top: '-5px', 
              right: '-5px', 
              background: 'var(--primary-color)', 
              color: 'white', 
              borderRadius: '50%',
               width: '18px', 
               height: '18px',
               display: 'flex', 
               justifyContent: 'center',
               alignItems: 'center', 
                fontSize: '10px', 
                fontWeight: 'bold' }}>
               {cartCount}
             </span>
           )}
        </div>

        {
          darkMode
            ?

            <IoSunnyOutline
              className="icon"
              onClick={() => setDarkMode(false)}
            />

            :

            <IoMoonOutline
              className="icon"
              onClick={() => setDarkMode(true)}
            />
        }


        <div 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} 
          onClick={() => setActiveMenu && setActiveMenu('profile')}
          title="View Profile"
        >
          <BsPersonCircle className="icon" style={{ margin: 0 }} />
          <span>
            {user?.name}
          </span>
        </div>

      </div>

    </header>

  );

}

export default Header;

