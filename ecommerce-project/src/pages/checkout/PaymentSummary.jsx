import axios from 'axios';
import { useNavigate } from 'react-router';
import formatMoney from "../../utils/money";


function PaymentSummary({paymentSummary,loadCart }){
   const navigate = useNavigate();
  async function createOrder(){
    try{
      const response = await axios.post('/api/orders');
      console.log('Order created:', response.data);
      await loadCart();
       navigate('/orders');

    } catch(error){
      console.log('Failed to create order:', error.message);

    }
  }
  return(
     <div className="payment-summary">
            <div className="payment-summary-title">
              Payment Summary
            </div>

            <div className="payment-summary-row">
              <div>Items ({paymentSummary? paymentSummary.totalItems:'Loading...'})
                :</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.productCostCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.shippingCostCents)}</div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostBeforeTaxCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.taxCents)}</div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">{formatMoney(paymentSummary?.totalCostCents)}</div>
            </div>

            <button  type="button" className="place-order-button button-primary" onClick={createOrder } >
              Place your order
            </button>
          </div>
  );

}
export default PaymentSummary;