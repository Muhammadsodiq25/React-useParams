import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const ProductDetails = () => {
  const {id} = useParams()  
  const [product,setProduct] = useState(null)

  useEffect(() => {
    axios
    .get(`https://fakestoreapi.com/products/${id}`)
    .then(res => setProduct(res.data))
  }, [id])

  if(!product) return <h2 style={{color:'white', textAlign:'center', width:'100%', fontSize:'40px',}}>Loading...</h2>
  return (
    <div className="cart" style={{margin:'0 auto', display:'flex', justifyContent:'center', alignItems:'center', width:'100%', color:'black', gap:'100px', textAlign:'center', marginTop:'90px', marginBottom:'50px', padding:'20px', background:'white', maxWidth:'1200px', borderRadius:'10px'}}>
      <img src={product.image} alt="" width={300} />
      <div style={{display:'flex', flexDirection:'column', gap:'20px', alignItems:'start',}}>
      <h3 style={{fontSize:'25px', width:'400px', fontWeight:'500', fontFamily:'monospace, sans-serif', textAlign:"start"}}>{product.title}</h3> 
      <em style={{color:'black', fontWeight:"500", fontSize:'20px'}}>{product.category}</em>
      <b style={{fontFamily:'monospace, sans-serif', fontWeight:'500', fontSize:'20px', color:'black'}}>${product.price}</b>
      <Link style={{color:'grey', fontFamily:"sans-serif", fontWeight:'500', fontSize:'15px'}} to={'/'}>Back to Home</Link>
      </div>
    </div>
  )
}

export default ProductDetails
