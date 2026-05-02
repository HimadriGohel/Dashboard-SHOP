import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import axios from 'axios';


function DashBoard() {

  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState("");


useEffect(() => {
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get('http://localhost:1000/get-users', {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`   
        }
      });
      setUsers(response.data.users);  
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;


  const OpenSidebar = () => {
    setOpenSidebarToggle(!openSidebarToggle);
  }



  // for the products

  return (
    <div className='grid-container'>
      <Header OpenSidebar={OpenSidebar} />
      <Sidebar 
        openSidebarToggle={openSidebarToggle} 
        OpenSidebar={OpenSidebar} 
        setActiveMenu={setActiveMenu} 
      />

      {/* Main Content Area */}
      <main className="main-container">
        {activeMenu === 'dashboard' && <Home />}
        
        {activeMenu === 'users' && (
          <div className="page-content">
            <h1 className="page-title">Users Management - Logged-in Users</h1>
            {users.length === 0 ? (
        <p>No users are currently logged in.</p>
      ) : (
       <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
          
          </div>
        )}
        
        {activeMenu === 'categories' && (
          <div className="page-content">
            <h1 className="page-title">Products</h1>
              <div className='product-form'>
            <input type='text' placeholder='Product Name' />
            <br></br>
            <input type="text" placeholder='Product Description'/>
            <br></br>
             <input type="file" accept='image/*'/>

             <div className='click-me'>
             <button className='click'>Add</button>
             <button className='click'>Delete</button>
             </div>
            </div>
          </div>
        )}
        
        {activeMenu === 'settings' && (
          <div className="page-content">
            <h1 className="page-title">Settings</h1>
          </div>
        )}
      </main>
    </div>
  )
}

export default DashBoard