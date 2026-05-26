import {
  BsPersonCircle,
  BsJustify
} from "react-icons/bs";

import {
  IoSunnyOutline,
  IoMoonOutline
} from "react-icons/io5";

import "./App.css";


function Header({
  OpenSidebar,
  darkMode,
  setDarkMode,
  setActiveMenu
}) {

  const userData = sessionStorage.getItem("user");

  const user =
    userData
      ? JSON.parse(userData)
      : null;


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

