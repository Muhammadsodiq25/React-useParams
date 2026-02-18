import { Link } from "react-router-dom"

const ProductCard = ({prod}) => {
  return (
    <div className="cart" style={{color:'black', display:'flex', justifyContent:'space-around', alignItems:'center', width:'100%', flexDirection:'column', gap:'20px', textAlign:'center', background:"white", padding:"20px", borderRadius:'8px'}}>
      <img src={prod.image} alt="" width={150} />
      <h3 style={{fontSize:'20px', width:'150px', fontWeight:'500', fontFamily:'monospace, sans-serif', textAlign:'center'}}>{prod.title}</h3>
      <b>${prod.price}</b>
        <Link to={`products/${prod.id}`}>See more!</Link>
    </div>
  )
}

export default ProductCard
