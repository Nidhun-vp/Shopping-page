import React, { useState,useEffect } from 'react';
import './Home.css'
import { getAllProducts } from '../../ApiService/api';
import { Link } from 'react-router-dom';



function Home() {
    const [products,setProducts]=useState([])

    useEffect(() => {
       
      const fetchproducts =async()=>{
        const data = await getAllProducts();
      console.log(data,"data")
      setProducts(data)
      }
            
    fetchproducts();
      
    },[])
    

  return (
  <div className='product-grid'>
   {
    products.map((product)=>(
    <div className="product" key={product.id}>
       <img src={product.image} alt="alternative"/>
       <h2>{product.title}</h2>
       <p>
         <span className='price'>${product.price}</span>
       </p>
       <Link to={`/product/${product.id}`}>
       <button>Product Details</button>
      </Link>

    </div>

    ))
   }
      

      
        
      
    <div className="product">
       <img src=" " alt="alternative"/>
       <h2>Sample</h2>
       <p>
         <span className='price'>10</span>
       </p>
       <button>Product Details</button>


    </div>




  </div>
  )
}

export default Home