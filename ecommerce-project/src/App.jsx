import  axios from 'axios';
import {useEffect, useState} from 'react'; 

import {Routes,Route} from 'react-router';
import HomePage from './pages/home/HomePage.jsx';
import CheckoutPage from './pages/checkout/CheckoutPage.jsx';
import OrdersPage from './pages/orders/OrdersPage.jsx';
import './App.css'

function App() {
  const [cart,setCart] = useState([]);

    async function loadCart(){
      try{
      
        const response= await axios.get('/api/cart-items?expand=product');
        console.log(response.data);
        setCart(response.data);
      }catch(error){
        console.log('Failed to fetch cart:', error.message);
      }
  
    }

  useEffect(()=>{

    loadCart();

  },[]);
  

  return (
   
  
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart}/>} />
    </Routes>
   
 
  )
}

export default App;
