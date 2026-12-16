import Home from "../pages/Home"
import Product from "../pages/Product"
import { Route } from "react-router-dom"
import { Routes } from "react-router-dom"
const AppRoutes = () => {
  return (
    <>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Product" element={<Product/>}/>
    </Routes>
    
    </>
  )
}

export default AppRoutes