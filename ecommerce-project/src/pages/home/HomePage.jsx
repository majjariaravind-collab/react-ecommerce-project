import {useEffect,useState} from 'react';

import axios from 'axios';

import Header from '../../components/Header.jsx';
import ProductsGrid from './ProductsGrid.jsx';

import './HomePage.css';

function HomePage ({ cart, loadCart }){
  const  [products,setProducts]=useState([]);
  

  useEffect (()=>{
    async function getProducts(){
      try{
        const response= await axios.get('/api/products');
        console.log(response.data);
        setProducts(response.data);

      }catch(error){
        console.log('Failed to fetch products:', error.message);

      }
    }

 



    getProducts();
    

  },[]);



  return (
    <> 
     <title>Ecommerce- project</title>
     
     <Header cart={cart} />
    <div className="home-page">
      <ProductsGrid products={products} loadCart={loadCart} />
   
    </div>
    </>

  );
}
export default HomePage;