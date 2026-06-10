import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import Profile from './Profile'
import Activity from './Activity'
import AddProduct from './addProduct'
import axios from 'axios';
import { HiOutlinePencilAlt } from "react-icons/hi";
import { MdDelete } from "react-icons/md";
import { useNavigate, useLocation } from 'react-router-dom'

import { FiSearch } from "react-icons/fi";



import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';


function DashBoard() {


  const location = useLocation();
  const getInitialMenu = () => {
    if (location.pathname === '/users') return 'users';
    if (location.pathname === '/product') return 'categories';
    if (location.pathname === '/activity') return 'activity';
    if(location.pathname === "/addProduct") return 'addproduct';
    if(location.pathname === "/orders") return 'orders';
    return 'dashboard';
  };

  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [activeMenu, setActiveMenu] = useState(getInitialMenu());

  useEffect(() => {
    setActiveMenu(getInitialMenu());
  }, [location.pathname]);



  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState("");

  const [productName , setProductName] = useState("");
  const [productDetails, setProductDetails] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productimage , setProductImage] = useState(null)
  const [currentimage , setCurrentImage ] = useState("");

//update user
  
 const [username, setUserName] = useState("");
 const [useremail, SetUserEmail] = useState("");

 const [showUserPopup , setShowuserPopup] = useState(false);
 const [editUserId , setEditUserId] = useState(null);

 const [selectedUserProfile, setSelectedUserProfile] = useState(null);
 const [addressInput, setAddressInput] = useState("");
 const [phoneInput, setPhoneInput] = useState("");

 const [products , setProducts] = useState([]);
 const [orders, setOrders] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  const [selectedUsers , setSelectedUsers] = useState("");

  const [darkMode , setDarkMode] = useState(true);


  const[SelectedUsers , setSelectedusers] = useState(null);



  const HandlesaveDetalis = ()=>{
    const updatedUser = users.map((user) =>

      user._id === SelectedUsers._id
      ?{
        ...user,
        addressInput,
       phoneInput
      }
      : user

    );

    setUsers(updatedUser)
   
  }


  // serch user in thr user table

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

   const filteredusers = users.filter((user) => {
  return (
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user._id.toLowerCase().includes(search.toLowerCase())
  );
});

  useEffect(() => {
    setPage(1);
  }, [search]);

  const totalPages = Math.ceil(filteredusers.length / rowsPerPage);
  const paginatedUsers = filteredusers.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
  };


const fetchProducts = async () => {
  try {
    const response = await axios.get("http://localhost:1000/get-product");
    setProducts(response.data.product); 
  } catch (err) {
    console.log(err);
  }
};

const fetchOrders = async () => {
  try {
    const response = await axios.get("http://localhost:1000/get-orders");
    setOrders(response.data.orders);
  } catch(err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchProducts();
  fetchOrders();
}, []);

useEffect(() => {
  const fetchUsers = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const role = sessionStorage.getItem("role");
  
      if(role !== "superadmin"){
        navigate("/user-dashboard")
      }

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

  // ADD PRODUCT
  const handleclick = async(e) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append("productName" , productName);
    formData.append("productDetails" , productDetails);
    formData.append("productimages" , productimage);
    
    let createdById = selectedUsers;
    let nameToSave = "Admin";
    if (selectedUsers) {
      const foundUser = users.find(u => u._id === selectedUsers);
      if (foundUser) {
        nameToSave = foundUser.name;
      }
    } else {
      const userStr = sessionStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        nameToSave = user.name || "Admin";
        createdById = user.id || user._id;
      }
    }
    
    formData.append("createdBy" , createdById);
    formData.append("userName", nameToSave);


    try{
      await axios.post("http://localhost:1000/create-product" , formData);
      fetchProducts();
      alert("product added successfully");
      
      // Clear form
      setProductName("");
      setProductDetails("");
      setProductImage(null);

    }
    catch(err){
        console.log(err);
        alert("Error product adding ")
    }
  };


  // OPEN POPUP
  const handleopenpopup = (product) => {

    console.log("selected product" , product);
    setShowPopup(true);
    setEditId(product._id);
    setProductName(product.productName);
    setProductDetails(product.productDetails);
    setProductPrice(product.price || "");
    setProductImage(null);    
    setCurrentImage(product.Productimage || "");
  }

  //  UPDATE PRODUCT
  const handleupdateproduct = async (id) =>{
    console.log("update click" , id);
    try{
      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("productDetails", productDetails);
      formData.append("price", productPrice);

      if(productimage){
        formData.append("productimages", productimage);
      }

      await axios.put(`http://localhost:1000/update-product/${editId}`, formData);

      alert("Product updated successfully");
      setShowPopup(false);
      fetchProducts();
      setProductImage(null);
      fetchProducts();  

    }catch(err){
      console.log(err);
    }
  }


  // DELETE product
  const handledeleteproduct = async(id) =>{
    try{
      await axios.delete(`http://localhost:1000/delete-product/${id}`);

      const updatedproducts = products.filter(product => product._id !== id);
      setProducts(updatedproducts);

    }catch(err){
        console.log(err);
    }
  }

  //user edit popup
  const handleOpenuserPopup = (user) =>{

    console.log(user);
    setShowuserPopup(true);
    setEditUserId(user._id);
    setUserName(user.name);
    SetUserEmail(user.email);
  }

const handleUpdateUser = async () => {

  try{

    await axios.put(
      `http://localhost:1000/update-user/${editUserId}`,
      {
        name: username,
        email: useremail
      }
    );

    alert("User updated successfully");

    setUsers(prevUsers =>
      prevUsers.map(user =>
        user._id === editUserId
          ? { ...user, name: username, email: useremail }
          : user
      )
    );

  setShowuserPopup(false);
  }catch(err){
    console.log(err);

    alert("User update failed");

  }
}

// delete user
const handledeleteusers = async (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;

  try {
    await axios.delete(`http://localhost:1000/delete-user/${id}`);
    setUsers(prevUsers => prevUsers.filter(user => user._id !== id));
    alert("User deleted successfully");
  } catch (err) {
    console.error(err);
    alert("Failed to delete user");
  }
};

const handleOpenUserProfileModal = (user) => {
  setSelectedUserProfile(user);
  setAddressInput(user.address || "");
  setPhoneInput(user.phone || "");

};

const handleSaveProfileDetails = async () => {
  try {
    await axios.put(
      `http://localhost:1000/update-user/${selectedUserProfile._id}`,
      {
        name: selectedUserProfile.name,
        email: selectedUserProfile.email,
        address: addressInput,
        phone: phoneInput
      }
    );
    alert("Profile updated successfully");
    
    setUsers(prevUsers =>
      prevUsers.map(u =>
        u._id === selectedUserProfile._id
          ? { ...u, address: addressInput, phone: phoneInput }
          : u
      )
    );
    setSelectedUserProfile(null);
  } catch (err) {
    console.log(err);
    alert("Failed to update profile details");
  }
};

const fetchProductsByUser = async(userid) =>{
  try{
    const response = await axios.get(`http://localhost:1000/get-product/${userid}`);
    setProducts(response.data.product);
  } catch(err){
    console.log(err);
  }
}

const getAddedBy = (product) => {
  if (product.createdBy?.name) return product.createdBy.name;
  if (product.userid?.name) return product.userid.name;
  
  const uid = product.userid || product.createdBy;
  const foundUser = users.find(u => u._id === uid);
  if (foundUser) return foundUser.name;
  
  return "Admin";
};

  return (
    <div className={`grid-container ${darkMode ? "dark-theme" : "light-theme"}` }>
      <Header OpenSidebar={OpenSidebar} darkMode={darkMode} setDarkMode={setDarkMode} setActiveMenu={setActiveMenu}/>
      <Sidebar 
        openSidebarToggle={openSidebarToggle} 
        OpenSidebar={OpenSidebar} 
        setActiveMenu={setActiveMenu} 
      />

      <main className="main-container">
        {activeMenu === 'profile' && <Profile />}
        {activeMenu === 'dashboard' && <Home setActiveMenu={setActiveMenu} />}
        {activeMenu === 'activity' && <Activity />}
        {activeMenu === 'addproduct' && <AddProduct fetchProducts={fetchProducts} setActiveMenu={setActiveMenu} />}
        
      {/* USERS SECTION */}

{activeMenu === 'users' && (

  <div className="page-content">
    <div className='page-content-inner'>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        <h1 className="page-title" style={{ borderBottom: 'none', marginBottom: 0, paddingBottom: 0 }}>
          Users
        </h1>
        <div className='search-box'>
          <FiSearch className='search-icon' style={{ color: '#9ca3af', fontSize: '20px', marginRight: '10px' }} />
          <input
            type="text"
            className="search-input"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>


      {users.length === 0 ? (

        <p>No users are currently logged in.</p>

      ) : (

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>

          </thead>
          <tbody>
            {paginatedUsers.map((user) => (
              <tr key={user._id}>
                <td onClick={() => handleOpenUserProfileModal(user)} 
                style={{cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 'bold'}} title="View Profile">{user.name}


                 {user.address && (
                 <div
                  style={{
                   fontSize: '12px',
                   color: '#9ca3af',
                   marginTop: '5px'
                     }}>
                   Address: {user.address}
                   </div>
                 )}
                </td>
                
                <td>{user.email}

                {user.phone && (
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#9ca3af',
                      marginTop: '5px'
                    }}
                  >
                 PhoneNo: {user.phone}
                  </div>
                )}
                </td>

                <td>
                  <div className="actions-cell">
                    <span className="action-btn edit-btn" onClick={() => handleOpenuserPopup(user)}>
                      <HiOutlinePencilAlt style={{ width:"20px", height:"20px" }} />
                    </span>
                    <span className="action-btn delete-btn" onClick={() => handledeleteusers(user._id)}>
                      <MdDelete style={{ width:"20px", height:"20px" }} />
                    </span>
                  </div>
                </td>
              </tr>
            ))}

          </tbody>
    </table>
      )}


      {totalPages > 0 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <Stack spacing={2}>
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={handlePageChange} 
              color="primary" 
              shape="rounded"
              sx={{
                '& .MuiPaginationItem-root': {
                  color: 'var(--text-primary)',
                },
                '& .MuiPaginationItem-root:hover': {
                  backgroundColor: 'var(--sidebar-hover)',
                },
                '& .Mui-selected': {
                  backgroundColor: 'var(--primary-color) !important',
                  color: '#fff',
                }
              }}
            />
          </Stack>
          
        </div>
      )}



      {/* USER UPDATE POPUP */}

      {showUserPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Update User</h2>
            <input
              type="text"
              placeholder="Enter Name"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />

            <br /><br />

            <input
              type="email"
              placeholder="Enter Email"
              value={useremail}
              onChange={(e) => SetUserEmail(e.target.value)}
            />

            <div
              style={{
                marginTop:"20px",
                display:"flex",
                gap:"10px"
              }}
            >

              <button
                onClick={handleUpdateUser}
                style={{flex:1}}
              >
                Update
              </button>

              <button
                onClick={() => setShowuserPopup(false)}
                style={{flex:1}}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM USER PROFILE POPUP (AS PER DEMO) */}
      {selectedUserProfile && (
        <div className="popup-overlay">
          <div className="user-profile-modal">
            <span className="close-icon" onClick={() => setSelectedUserProfile(null)}>&times;</span>
            <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: 'var(--text-primary)' }}>Customer details</h2>
            
            <div className="user-profile-header-card">
              <div className="user-profile-info">
                <h3>{selectedUserProfile.name}</h3>
                <p>Joined {selectedUserProfile.createdAt ? new Date(selectedUserProfile.createdAt).toLocaleDateString() : 'recently'}</p>
              </div>
            </div>

            <div className="user-profile-address-card">
              <h4 style={{ marginBottom: '15px', fontSize: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Default Address <HiOutlinePencilAlt style={{ cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '18px' }} />
              </h4>
              
              <div className="address-field">
                <label>Address</label>
                <input 
                  type="text" 
                  value={addressInput} 
                  onChange={(e) => setAddressInput(e.target.value)}
                  placeholder="Enter Address (e.g. Shatinon Mekalan, Vancouver)"
                />
              </div>

              <div className="address-field">
                <label>Email</label>
                <p style={{ color: 'var(--primary-color)', fontSize: '15px', marginTop: '4px' }}>{selectedUserProfile.email}</p>
              </div>

              <div className="address-field">
                <label>Phone</label>
                <input 
                  type="text" 
                  value={phoneInput} 
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="Enter Phone Number"
                />
              </div>

              <button 
                onClick={handleSaveProfileDetails}
                style={{ marginTop: '20px' }}
              >
                Save Address & Details
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  </div>

)}

        {activeMenu === 'categories' && (
          <div className="page-content">
            <h1 className="page-title">Products</h1>
          
            {/* USER FILTER */}
            <div style={{ marginBottom: "20px" }}>
              <select value={selectedUsers} 
                onChange={(e) => {
                  setSelectedUsers(e.target.value);
                  fetchProductsByUser(e.target.value);
                }}>
                <option value="" className='optionclass'>Filter By Users</option>
                {users.map((user) =>(
                   <option key={user._id} value={user._id}>{user.name}</option>
                ))}
              </select>
            </div>

            {/* PRODUCT GRID */}
            <div className="product-grid">
              {products.map((product) => (
                <div className="product-card" key={product._id}>
                  <div className="product-card-img-wrapper">
                    <img src={`http://localhost:1000/public/uploads/${product.Productimage}`} alt={product.productName} />
                  </div>
                  <div className="product-card-content">
                    <h3 className="product-card-title">{product.productName}</h3>
                    <p className="product-card-desc">{product.productDetails}</p>
                    
                    {product.price && (
                      <p className="product-card-price" 
                      style={{ 
                        fontWeight: 'bold', 
                        fontSize: '16px', 
                        marginBottom: '10px', 
                        borderRadius : '3px',
                        color: 'var(--text-primary)' }}>
                        Price: ₹{product.price}
                      </p>
                    )}

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '10px', fontStyle: 'italic' }}>
                      Added by: {getAddedBy(product)}
                    </p>

                    <div className="product-card-actions">
                      <button className="card-action-btn edit" onClick={() => handleopenpopup(product)}>
                        <HiOutlinePencilAlt className="btn-icon" /> Update
                      </button>
                      <button className="card-action-btn delete" onClick={() => handledeleteproduct(product._id)} title="Delete Product">
                      <MdDelete className="btn-icon" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
     
{/* POPUP */}
{showPopup && (
  <div className="popup-overlay">
    <div className="popup-box">
      <h2>Edit Product</h2>

      <input
        type="text"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        placeholder="Product Name"
      />

      <input
        type="text"
        value={productDetails}
        onChange={(e) => setProductDetails(e.target.value)}
        placeholder="Product Details"
      />

      <input
        type="number"
        value={productPrice}
        onChange={(e) => setProductPrice(e.target.value)}
        placeholder="Product Price"
      />

      {/* Current Image */}
      {currentimage && (
        <p style={{ margin: "8px 0 5px 0", color: "#444", fontSize: "14px" }}>
          <strong>Current Image:</strong> {currentimage}
        </p>
      )}

      {/* New Image Upload */}
      <label style={{ marginTop: "8px", display: "block", fontWeight: "bold" }}>
        New Image:
      </label>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
        <input
          type="file"
          accept="image/*"
          id="fileInput"
          onChange={(e) => setProductImage(e.target.files[0])}
          style={{ display: "none" }}
        />
        
        <button 
          type="button"
          onClick={() => document.getElementById('fileInput').click()}
          style={{
            padding: "12px 16px",
            background: "var(--bg-color)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
            flex: 1
          }}
        >
          Choose File
        </button>

        {productimage && (
          <span style={{ color: "var(--success-color)", fontWeight: "bold", fontSize: "14px" }}>
            Selected: {productimage.name}
          </span>
        )}
      </div>

      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button onClick={handleupdateproduct} style={{ flex: 1 }}>
          Update
        </button>
        <button 
          onClick={() => {
            setShowPopup(false);
            setProductImage(null);
          }} 
          style={{ flex: 1 }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
  
)}
    </div>
        )}

        {/* order page */}

        {activeMenu === 'orders' && (
          <div className="page-content">
            <h1 className="page-title">Orders</h1>
            
            {orders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>CUSTOMER</th>
                    <th>PAYMENT STATUS</th>
                    <th>ADDRESS</th>
                    <th>PHONE NUMBER</th>
                    <th>DELIVERY TYPE</th>
                    <th>DATE</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td style={{ fontWeight: 'bold' }}>
                        {order.customerName}
                      </td>
                      <td>
                        <span style={{ backgroundColor: '#d4edda', color: '#155724', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', display: 'inline-block' }}>
                          {order.paymentStatus} ✔
                        </span>
                      </td>
                      <td>{order.address}</td>
                      <td>{order.phone}</td>
                      <td>{order.deliveryType}</td>
                      <td>{new Date(order.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

      </main>
    </div>

  
  )
}


export default DashBoard