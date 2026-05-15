import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import axios from 'axios';
import { HiOutlinePencilAlt } from "react-icons/hi";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom'

function DashBoard() {

  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState("");

  const [productName , setProductName] = useState("");
  const [productDetails, setProductDetails] = useState("");
  const [productimage , setProductImage] = useState(null)
  const [currentimage , setCurrentImage ] = useState("");

  //update user
  
  const [username, setUserName] = useState("");
 const [useremail, SetUserEmail] = useState("");

 const [showUserPopup , setShowuserPopup] = useState(false);
 const [editUserId , setEditUserId] = useState(null);

  const [products , setProducts] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [editId, setEditId] = useState(null);

   const navigate = useNavigate();


const fetchProducts = async () => {
  try {
    const response = await axios.get("http://localhost:1000/get-product");
    setProducts(response.data.product); 
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchProducts();
}, []);

useEffect(() => {
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");
  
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

    try{
      await axios.post("http://localhost:1000/create-product" , formData);
      fetchProducts();
      alert("product added successfully");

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

  return (
    <div className='grid-container'>
      <Header OpenSidebar={OpenSidebar} />
      <Sidebar 
        openSidebarToggle={openSidebarToggle} 
        OpenSidebar={OpenSidebar} 
        setActiveMenu={setActiveMenu} 
      />

      <main className="main-container">
        {activeMenu === 'dashboard' && <Home />}
      {/* USERS SECTION */}

{activeMenu === 'users' && (

  <div className="page-content">

    <div className='page-content-inner'>

      <h1 className="page-title">
        Users Management - Logged-in Users
      </h1>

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

            {users.map((user) => (

              <tr key={user._id}>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td className="actions-cell">
                  <span className="action-btn edit-btn" onClick={() => handleOpenuserPopup(user)}>
                    <HiOutlinePencilAlt style={{ width:"20px", height:"20px" }} />
                  </span>
                  <span className="action-btn delete-btn" onClick={() => handledeleteusers(user._id)}>
                    <MdDelete style={{ width:"20px", height:"20px" }} />
                  </span>
                </td>



              </tr>

            ))}

          </tbody>

        </table>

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

    </div>

  </div>

)}

        {activeMenu === 'categories' && (
          <div className="page-content">
            <h1 className="page-title">Products</h1>
          
            {/* ADD FORM */}
            <form onSubmit={ handleclick}>
            <div className='product-form'>
            <input type='text' placeholder='Product Name' value={productName} 
            onChange={(e) => setProductName(e.target.value)}/>
            <br/>
            <input type="text" placeholder='Product Description' value={productDetails}
            onChange={(e) => setProductDetails(e.target.value)}/>
            <br/>
             <input type="file" accept='image/*' onChange={(e) => setProductImage(e.target.files[0])}/>
             <div className='click-me'>
             <button type='submit' className='click'>Add</button>  
             </div>
            </div>
            </form>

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
            padding: "10px 15px",
            background: "#f0f0f0",
            border: "1px solid #ccc",
            borderRadius: "6px",
            cursor: "pointer",
            flex: 1
          }}
        >
          Choose File
        </button>

        {productimage && (
          <span style={{ color: "green", fontWeight: "bold", fontSize: "14px" }}>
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
      </main>
    </div>
  )
}


export default DashBoard