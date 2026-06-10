import { useEffect, useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import Sidebar from './Sidebar'
import Profile from '../Profile'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

import { IoMdCart } from "react-icons/io";

function DashBoard() {

  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const [users , setUsers] = useState([]);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState("");
  const [products , setProducts] = useState([]);
  const navigate = useNavigate();

  const [darkMode , setDarkMode] = useState(true);

  // Cart States
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Buy Modal States
  const [buyProduct, setBuyProduct] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePlaceOrder = async () => {
    try {
      if (!deliveryAddress || !phoneNumber) {
        alert("Please provide address and phone number.");
        return;
      }
      
      const userStr = sessionStorage.getItem("user");
      let customerName = "Unknown Customer";
      if (userStr) {
        const userObj = JSON.parse(userStr);
        customerName = userObj.name || "Customer";
      }

      const token = sessionStorage.getItem("token");

      const response = await axios.post("http://localhost:1000/place-order", {
        customerName,
        productName: buyProduct.productName,
        price: buyProduct.price,
        address: deliveryAddress,
        phone: phoneNumber,
        paymentMethod
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 201) {
        alert('Order Placed Successfully!');
        setIsBuyModalOpen(false);
        setDeliveryAddress("");
        setPhoneNumber("");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to place order.");
    }
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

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

const getAddedBy = (product) => {
  if (product.createdBy?.name) return product.createdBy.name;
  if (product.userid?.name) return product.userid.name;
  
  const uid = product.userid || product.createdBy;
  const foundUser = users.find(u => u._id === uid);
  if (foundUser) return foundUser.name;
  
  return "Admin";
};


const handlePayment = async () => {
  const orderResponse = await axios.post(
    "http://localhost:1000/create-order"
  );

  const order = orderResponse.data;

  const options = {
    key: "rzp_test_SzYNFcCUWvPG3p",
    amount: order.amount,
    currency: order.currency,
    order_id: order.id,

    handler: async function (response) {
      console.log("Payment Success", response);

      await handlePlaceOrder();

      alert("Payment & Order Successful");
    },
  };

  const razorpay = new window.Razorpay(options);
  razorpay.open();
};

  return (
    <div className={`grid-container ${darkMode ? "dark-theme" : "light-theme"}` }>
      <Header OpenSidebar={OpenSidebar} darkMode={darkMode} setDarkMode={setDarkMode} setActiveMenu={setActiveMenu} setIsCartOpen={setIsCartOpen} cartCount={cart.length} />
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
          
            {/* PRODUCT GRID */}
            <div className="product-grid">
              {products
                .filter((product) => {
                  const uid = product.userid || product.createdBy;
                  const foundUser = users.find(u => u._id === uid);
                  return foundUser && foundUser.role === 'superadmin';
                })
                .map((product) => (
                <div className="product-card" key={product._id}>
                  <div className="product-card-img-wrapper">
                    <img src={`http://localhost:1000/public/uploads/${product.Productimage}`} alt={product.productName} />
                  </div>
                  <div className="product-card-content">
                    <h3 className="product-card-title">{product.productName}</h3>
                    <p className="product-card-desc">{product.productDetails}</p>
                    
                    {product.price && (
                      <p className="product-card-price" style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '10px', color: 'var(--text-primary)' }}>
                        Price: ₹{product.price}
                      </p>
                    )}

                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '10px', fontStyle: 'italic' }}>
                      Added by: {getAddedBy(product)}
                    </p>

                    <div className="product-card-actions" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                      <button className="card-action-btn buy" 
                      style={{ 
                        flex: 1, 
                        backgroundColor: '#28a745', 
                        color: 'white', 
                        padding: '8px', 
                        border: 'none', 
                        borderRadius: '4px', 
                        cursor: 'pointer' }}
                       onClick={() => { setBuyProduct(product); setPaymentMethod("COD"); setIsBuyModalOpen(true); }}>
                        Buy
                      </button>

                      <button className="card-action-btn add-to-cart" 
                      style={{ 
                        flex: 1, 
                        backgroundColor: '#007bff',
                         color: 'white', 
                         padding: '8px', 
                         border: 'none', 
                         borderRadius: '4px',
                         cursor: 'pointer' }} 
                         onClick={() => handleAddToCart(product)}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}
      </main>

      {/* CART SLIDER UI */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-slider ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="empty-cart-msg">
              <span className="empty-cart-icon"><IoMdCart/></span>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-img-container">
                  <img src={`http://localhost:1000/public/uploads/${item.Productimage}`} alt={item.productName} className="cart-item-img" />
                </div>
                <div className="cart-item-details">
                  <h4 className="cart-item-title">{item.productName}</h4>
                  <p className="cart-item-price">₹{item.price}</p>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button onClick={() => handleQuantityChange(item._id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item._id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-item-btn" onClick={() => handleRemoveFromCart(item._id)}>
                       Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>₹{cart.reduce((total, item) => total + (item.price * item.quantity), 0)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>

      {/* BUY MODAL */}

      {isBuyModalOpen && buyProduct && (
        <>
          <div className="cart-overlay open" onClick={() => setIsBuyModalOpen(false)}></div>
          <div className="buy-modal" style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            backgroundColor: darkMode ? '#2d2d2d' : '#fff', color: darkMode ? '#fff' : '#000',
            padding: '20px', borderRadius: '8px', zIndex: 1000, width: '90%', maxWidth: '500px',
            maxHeight: '90vh', overflowY: paymentMethod === 'GPay' ? 'auto' : 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Checkout</h2>
              <span onClick={() => setIsBuyModalOpen(false)} style={{ fontSize: '20px', cursor: 'pointer', color: darkMode ? '#fff' : '#000' }}>✕</span>
            </div>

            {/* Product Details */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '15px' }}>
              <img src={`http://localhost:1000/public/uploads/${buyProduct.Productimage}`} alt={buyProduct.productName} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>{buyProduct.productName}</h3>
                <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: darkMode ? '#aaa' : 'gray' }}>{buyProduct.productDetails}</p>
                <p style={{ margin: '0', fontWeight: 'bold' }}>Price: ₹{buyProduct.price}</p>
              </div>
            </div>

        {/* User Details Form */}
            <div style={{ marginBottom: '10px' }}>
              <label style={{ 
              display: 'block', 
              marginBottom: '5px', 
              fontWeight: 'bold' }}>
              Delivery Address</label>
              <textarea placeholder="Enter full delivery address" rows="2" 
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderRadius: '4px', 
                border: '1px solid #ccc', 
                marginBottom: '10px', 
                backgroundColor: darkMode ? '#444' : '#fff', 
                color: darkMode ? '#fff' : '#000', 
                resize: 'none' }}>
                  
                </textarea>

              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Phone Number</label>
              <input type="tel" placeholder="Enter phone number" 
                 value={phoneNumber}
                 onChange={(e) => setPhoneNumber(e.target.value)}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '10px', backgroundColor: darkMode ? '#444' : '#fff', color: darkMode ? '#fff' : '#000' }} />
            </div>

            {/* Price Details */}

            <div style={{ marginBottom: '10px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
              <h4 style={{ margin: '0 0 5px 0' }}>Price Details</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>Total Amount:</span>
                <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#28a745' }}>₹{buyProduct.price}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ margin: '0 0 10px 0' }}>Payment Method</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="radio" name="paymentMethod" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
                  Cash on Delivery (COD)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="radio" name="paymentMethod" value="GPay" checked={paymentMethod === 'GPay'} onChange={() => setPaymentMethod('GPay')} />
                  GPay (QR Scanner)
                </label>
              </div>

              {paymentMethod === 'GPay' && (
                <div style={{ marginTop: '15px', textAlign: 'center', backgroundColor: darkMode ? '#333' : '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
                  <p style={{ fontSize: '14px', marginBottom: '10px', fontWeight: 'bold' }}>Scan this QR code to pay ₹{buyProduct.price}</p>
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=StaticGpayQR" alt="GPay QR Code" style={{ border: '2px solid #ccc', padding: '5px', borderRadius: '8px', backgroundColor: '#fff' }} />
                  <p style={{ fontSize: '12px', marginTop: '10px', color: darkMode ? '#aaa' : 'gray' }}>Note: This is a static mock QR code.</p>
                </div>
              )}
            </div>

            <button style={{ width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
                    onClick={handlePayment}>
              Place Order
            </button>

          </div>
        </>
      )}

    </div>
   
  )
}


export default DashBoard