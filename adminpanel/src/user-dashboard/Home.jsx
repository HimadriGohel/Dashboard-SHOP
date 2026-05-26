import 
{ BsFillArchiveFill}
 from 'react-icons/bs'



 import { useEffect, useState } from 'react';
 import axios from 'axios';

function Home({ setActiveMenu }) {

const[productcount , setProductCount] = useState(0);


  const fetchCounts = async () => {
    try {
      const userStr = sessionStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        const productRes = await axios.get(`http://localhost:1000/get-product/${user.id || user._id}`);
        if (productRes.data && productRes.data.product) {
          setProductCount(productRes.data.product.length);
        }
      }
    }
    catch(err){
       console.log(err);
    }
  };

    useEffect(() =>{
    fetchCounts();
  }, []);






  return (
       <div className='main-container'>
        <div className='main-title'>
            <h3>DASHBOARD</h3>
        </div>

        <div className='main-cards'>
            <div className='card' onClick={() => setActiveMenu && setActiveMenu('categories')} style={{cursor: 'pointer'}}>
                <div className='card-inner'>
                    <h3>PRODUCTS</h3>
                    <BsFillArchiveFill className='card_icon'/>
                </div>
                <h1>{productcount}</h1>
            </div>
        </div>


    </div>
  )
}


export default Home