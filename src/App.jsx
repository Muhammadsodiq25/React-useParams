import { Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import ProductDetails from "./pages/productDetails/ProductDetails"

const App = () => {
  return (
    <div style={{background:'dodgerblue', padding:'50px 100px', color:'white', alignItems:'center'}}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products/:id" element={<ProductDetails/>}/>
      </Routes>
    </div>
  )
}

export default App
