import axios from "axios"
import { useEffect, useState } from "react"
import ProductCard from "../../components/productCard/ProductCard"

const Home = () => {
  const [prod,setProd] = useState([])
  const [loading,setLoading] = useState(true)

  useEffect(() => {
    axios
    .get('https://fakestoreapi.com/products')
    .then(res => setProd(res.data))
    setLoading(false)
  }, [])

  if(loading) return <h2>Loading...</h2>
  return (
    <div style={{display:'flex', flexDirection:'column', gap:'50px', alignItems:'center', textAlign:'center', backgroundColor:'dodgerblue', padding:'50px 100px'}}>
      <h1 style={{fontFamily:'monospace,sans-serif', fontWeight:'700', fontSize:'50px', color:'white', borderBottom:"2px solid white"}}>Welcome to MS shop</h1>
    <div style={{display:'grid', gridTemplateColumns:"repeat(3, 1fr)", justifyContent:'space-between', flexWrap:'wrap', alignItems:'center', width:'100%', gap:'70px'}}>
              {
        prod.map(item => {
          return <ProductCard key={item.id} prod={item} />
        })
      }
      </div>
    </div>
  )
}

export default Home
