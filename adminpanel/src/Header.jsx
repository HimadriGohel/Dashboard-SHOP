import {
  BsFillBellFill,
  BsPersonCircle,
  BsJustify
} from "react-icons/bs";

import {
  IoSunnyOutline,
  IoMoonOutline
} from "react-icons/io5";

import { MdDelete } from "react-icons/md";

import "./App.css";

import { useEffect, useState } from "react";
import axios from "axios";

function Header({ OpenSidebar,darkMode,setDarkMode, setActiveMenu}) {

  const userData = localStorage.getItem("user");

  const user =
    userData
      ? JSON.parse(userData)
      : null;

  const [notification, setNotification] = useState([]);
  const [showNotification, setShowNotification] = useState(false);


  useEffect(() => {
    fetchNotifications();
  }, []);



  const fetchNotifications = async () => {

    try {

      const res =
        await axios.get(
          "http://localhost:1000/get-notification"
        );

      setNotification(res.data);

    }

    catch (err) {

      console.log(err);

    }

  };



  const markAllRead = async () => {

    try {

      await axios.put(
        "http://localhost:1000/markallread-notification"
      );

      fetchNotifications();

    }

    catch (err) {

      console.log(err);

    }

  };



  const deleteNotification = async (id) => {
    try {
      await axios.delete(`http://localhost:1000/delete-notification/${id}`);
      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };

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



        <div className="bell-container">

          <BsFillBellFill
            className="icon"
            onClick={() =>
              setShowNotification(
                !showNotification
              )
            }
          />

          <span className="count1">

            {
              notification.filter(
                item =>
                  !item.isRead
              ).length
            }

          </span>


          {
            showNotification && (

              <div className="notification-box">

                <button
                  className="mark-btn"
                  onClick={markAllRead}
                >
                  Mark All
                </button>


                <div className="notify-list">
                  {
                    notification.length > 0
                      ? notification.map((item) => (
                        <div
                          className={`notify-item ${!item.isRead ? "unread" : ""}`}
                          key={item._id}
                        >
                          <div className="notify-header">
                            <span className="notify-user">{item.userName || "Admin"}</span>
                            <div className="notify-time-action">
                              <span className="notify-time">
                                {new Date(item.createdBy).toLocaleDateString([], { month: 'short', day: 'numeric' })} at {new Date(item.createdBy).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              <MdDelete 
                                className="notify-delete-icon" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(item._id);
                                }} 
                                title="Delete Notification"
                              />
                            </div>
                          </div>
                          <p className="notify-message">
                            {item.message}
                          </p>
                        </div>
                      ))
                      : <p className="notify-empty">No Notification</p>
                  }
                </div>

              </div>

            )
          }

        </div>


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