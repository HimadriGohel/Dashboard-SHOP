import { Editor } from 'primereact/editor';
import { useState, useRef } from 'react';
import axios from 'axios';
import './AddProduct.css'

export default function AddProduct({ fetchProducts, setActiveMenu }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [price, setPrice] = useState('');
  const [productimage, setProductImage] = useState(null);
  const fileInputRef = useRef(null);

  const [imagePreview , setImagePreview] = useState(null);

  const handleimagechange = (e) =>{
    const file = e.target.files[0];

    if(file){
      setProductImage(file);
      const objecturl = URL.createObjectURL(file);
      setImagePreview(objecturl)
    }
  }
 
  const handleRemoveImage = () =>{
    setImagePreview(null);
    setProductImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }
  
   
  const handleImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAddProduct = async () => {
    if (!title) {
      alert("Please enter a product title.");
      return;
    }

    const formData = new FormData();
    formData.append("productName", title);
    
   
    const strippedText = text.replace(/(<([^>]+)>)/gi, "");
    formData.append("productDetails", strippedText || "No description");
    formData.append("price", price);

    if (productimage) {
      formData.append("productimages", productimage);
    }

    const userStr = sessionStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      formData.append("createdBy", user.id || user._id);
      formData.append("userName", user.name || "Admin");
    }

    try {
      await axios.post("http://localhost:1000/create-product", formData);
      if (fetchProducts) {
        fetchProducts();
      }
      alert("Product added successfully!");
      if (setActiveMenu) {
        setActiveMenu("categories");
      } else {
        setTitle("");
        setText("");
        setPrice("");
        setProductImage(null);
        setImagePreview(null);
      }
    } catch (err) {
      console.log(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="add-product-container">
      <div className="add-product-header">
        <h2>Add a product</h2>
        <p>Orders placed across your store</p>
      </div>

      <div className="add-product-form">
        <div className="add-product-form-group">
          <label>Product Title</label>
          <input 
            type="text" 
            className="add-product-input" 
            placeholder="Write title here..." 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="add-product-form-group">
          <label>Product Price</label>
          <input 
            type="number" 
            className="add-product-input" 
            placeholder="Enter price here..." 
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="add-product-form-group">
          <label>Product Description</label>
          <div className="add-product-editor-container">
            <Editor
              value={text}
              onTextChange={(e) => setText(e.htmlValue)}
              style={{ height: '250px' }}
              placeholder="Write a description here..."
            />
          </div>
        </div>

        <div className="add-product-form-group">
          <label>Display images</label>

        <div className="upload-container">
      {imagePreview && (
          <div className="preview-wrapper">
        <div className="square-box">
          <img src={imagePreview} alt="Preview" />
        </div>
          <button className="remove-btn" onClick={handleRemoveImage}>
            &times;
          </button>
        </div>
      )}
    </div>

          <div className="add-product-image-upload" onClick={handleImageClick}>
            <div className="add-product-image-upload-text">
              Drag your photo here or <span className="add-product-image-upload-link">Browse from device</span>
            </div>
            <div className="add-product-image-icon">
               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
                <line x1="19" y1="3" x2="19" y2="9"></line>
                <line x1="16" y1="6" x2="22" y2="6"></line>
              </svg>
            </div>
            <input 
              type="file" 
              className="add-product-image-input" 
              accept="image/*" 
              ref={fileInputRef}
              onChange={handleimagechange}
            />
          </div>
        </div>

        <button className='product-add' onClick={handleAddProduct}>Add Product</button>
      </div>
    </div>
  );
}