import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import Profile from '../Profile'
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


  const [products , setProducts] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();



  const [darkMode , setDarkMode] = useState(true);


const fetchProducts = async () => {
  try {
    const userStr = sessionStorage.getItem("user");
    let userId = "";
    if (userStr) {
      const user = JSON.parse(userStr);
      userId = user.id || user._id;
    }
    
    if (userId) {
      const response = await axios.get(`http://localhost:1000/get-product/${userId}`);
      setProducts(response.data.product); 
    } else {
      const response = await axios.get("http://localhost:1000/get-product");
      setProducts(response.data.product); 
    }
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
    if (productimage) {
      formData.append("productimages" , productimage);
    }

    const userStr = sessionStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      formData.append("createdBy" , user.id || user._id);
      formData.append("userName" , user.name || "User");
    }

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
        alert("Error product adding")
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
      {/* USERS SECTION */}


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
            <label style={{ 
              flex: 1, 
              minWidth: '200px', 
              cursor: 'pointer', 
              padding: '12px 16px', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-md)', 
              backgroundColor: 'var(--bg-color)', 
              color: 'var(--text-primary)', 
              fontSize: '14px', 
              margin: 0, 
              display: 'flex', 
              alignItems: 'center' 
            }}>
              <input type="file" accept='image/*' onChange={(e) => setProductImage(e.target.files[0])} style={{ display: 'none' }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {productimage ? productimage.name : 'Choose Image File'}
              </span>
            </label>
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