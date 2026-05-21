import 
{ BsFillArchiveFill,  BsPeopleFill}
 from 'react-icons/bs'

  import 
 { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } 
 from 'recharts';

 import { useEffect, useState } from 'react';
 import axios from 'axios';
  
 function Home({ setActiveMenu }) {

const[productcount , setProductCount] = useState(0);
const[usercount , setUserCount] = useState(0);


  const fetchCounts = async () => {
    try {
    const productRes = await axios.get("http://localhost:1000/getproduct/count");

    const userRes = await axios.get("http://localhost:1000/getuser/count");
    
    setProductCount(productRes.data.count);
    console.log(productRes.data);
    setUserCount(userRes.data.count);
    console.log(userRes.data);
    }
    catch(err){
       console.log(err);
    }
  };

    useEffect(() =>{
    fetchCounts();
  }, []);



  const barData = [
    {
      name: 'Overview',
      Products: productcount,
      Customers: usercount,
    }
  ];

  const lineData = [
    { name: 'Start', Products: 0, Customers: 0 },
    { name: 'Current', Products: productcount, Customers: usercount },
  ];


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
            <div className='card' onClick={() => setActiveMenu && setActiveMenu('users')} style={{cursor: 'pointer'}}>
                <div className='card-inner'>
                    <h3>CUSTOMERS</h3>
                    <BsPeopleFill className='card_icon'/>
                </div>
                <h1>{usercount}</h1>
            </div>
        </div>

        <div className='charts'>
            <ResponsiveContainer width="100%" height="100%">
            <BarChart
            width={500}
            height={300}
            data={barData}
            margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
            }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Products" fill="#8884d8" />
                <Bar dataKey="Customers" fill="#82ca9d" />
                </BarChart>
            </ResponsiveContainer>

            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                width={500}
                height={300}
                data={lineData}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
                >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Products" stroke="#8884d8" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="Customers" stroke="#82ca9d" />
                </LineChart>
            </ResponsiveContainer>

        </div>
    </div>
  )}


export default Home