import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import axios from 'axios';
import { HiOutlinePencilAlt } from "react-icons/hi";
import { MdDelete } from "react-icons/md";

function DashBoard() {

  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState("");

  const [productName , setProductName] = useState("");
  const [productDetails, setProductDetails] = useState("");
  const [productimage , setProductImage] = useState(null)

  const [products , setProducts] = useState([]);
  console.log(products);

  const[ispopupopen , setIsPopupOpen] = useState(false);

  const handleopenpopup = () =>{
    setIsPopupOpen(true);
  }

  const handleclosepopup = () =>{
    setIsPopupOpen(false);
  }


const fetchProducts = async () => {

  try {

    const response = await axios.get("http://localhost:1000/get-product");

    setProducts(response.data.product); 

    console.log(response);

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


  const handleclick = async(e) =>{
    e.preventDefault();

    const formData = new FormData();
    formData.append("productName" , productName);
    formData.append("productDetails" , productDetails);
    formData.append("productimages" , productimage);

    try{
      const response = await 
      axios.post("http://localhost:1000/create-product" ,
        formData
      );

      fetchProducts();
      console.log(response);
      alert("product added successfully,")
    }
    catch(err){
        console.log(err);
        alert("Error product adding ")
    }
  };

    // const handleupdateproduct = async() =>{

    //   try{
    //     const response = await axios.put("http://localhost:1000/update-product/:id");
    //     console.log(response);

    //   }catch(err){
    //     console.log(err);
    //   }
    // }

    const handledeleteproduct = async(id) =>{

      console.log("sending id" , id);

      try{
        const response = await axios.delete(`http://localhost:1000/delete-product/${id}`);
        console.log(response);

      const updatedproducts = products.filter(product => product._id !== id);
      setProducts(updatedproducts);
    

      }catch(err){
          console.log(err);
      }
    }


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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td></td>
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
            <form onSubmit={ handleclick}>
            <div className='product-form'>
            <input type='text' placeholder='Product Name' value={productName} 
            onChange={(e) => setProductName(e.target.value)}/>
            <br></br>
            <input type="text" placeholder='Product Description' value={productDetails}
            onChange={(e) => setProductDetails(e.target.value)}/>
            <br></br>
             <input type="file" accept='image/*' onChange={(e) => setProductImage(e.target.files[0])}/>
             <div className='click-me'>
             <button type='submit' className='click'>Add</button>  
             </div>
            </div>
            </form>
            <table border="1">
              <thead>
                <th>ProductName</th>
                <th>ProductDetails</th>
                <th>ProductImage</th>
                <th>Action</th>
              </thead>

              <tbody>
                {products.map((product) =>(
                  <tr key={product.id}>
                    <td>{product.productName}</td>
                    <td>{product.productDetails}</td>
                   <td><img src={`http://localhost:1000/public/uploads/${product.Productimage}`}alt="product" width="80"/>
                   </td>
                   <td><HiOutlinePencilAlt style={{"width" : "50px" , "height" : "27px"}} onClick={handleopenpopup}/> <MdDelete style={{"width" : "50px" , "height" : "27px"}} onClick={() => handledeleteproduct(product._id)}/></td>
                 </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}


export default DashBoard