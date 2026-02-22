import React from 'react'
import{useParams} from 'react-router-dom'
function Product() {
       const{id}=useParams()
  return (
    <div>
       {""}

     <h1> product List </h1> 
     <p>showing the product id:{id} </p>
    </div>
  )
}

export default Product
