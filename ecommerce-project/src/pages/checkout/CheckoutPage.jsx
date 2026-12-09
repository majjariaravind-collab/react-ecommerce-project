import axios from 'axios';

import { useState, useEffect } from 'react';
import './checkout-header.css';
import './checkoutPage.css';

import OrderSummary from './OrderSummary.jsx';
import PaymentSummary from './PaymentSummary.jsx';



function CheckoutPage({ cart, loadCart }) {

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary,setPaymentSummary]= useState(null);
  

  useEffect(() => {
    async function getDeliveryDate() {
      try {
        const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
        console.log(response.data);
        setDeliveryOptions(response.data);

      } catch (error) {
        console.log('Failed to fetch Delivery Date:', error.message);
      }

    }

     async function getPaymentSummary() {
      try {
        const response = await axios.get('/api/payment-summary');
        console.log(response.data);
        setPaymentSummary(response.data);
        

      } catch (error) {
        console.log('Failed to fetch Payment Summary:', error.message);
      }

    }
   
      
       
       
      
   Promise.all([getPaymentSummary(),getDeliveryDate()]);

   
    


  }, [cart]);


  return (
    <>
      <title>Checkout</title>


      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">3 items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">

          < OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

          < PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
         

         
        </div>
      </div>
    </>

  );
}
export default CheckoutPage;