import {useEffect, useState} from 'react'; 
import  axios from 'axios';
import {Routes,Route} from 'react-router';
import HomePage from './pages/home/HomePage.jsx';
import CheckoutPage from './pages/checkout/CheckoutPage.jsx';
import OrdersPage from './pages/orders/OrdersPage.jsx';
import './App.css'

function App() {
  const [cart,setCart] = useState([]);

  useEffect(()=>{
       async function getCartProducts(){
      try{
        const response= await axios.get('/api/cart-items?expand=product');
        console.log(response.data);
        setCart(response.data);

      }catch(error){
        console.log('Failed to fetch cart:', error.message);
      }
    }

    getCartProducts();

  },[]);
  

  return (
   
  
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart}/>} />
    </Routes>
   
 
  )
}

export default App;
