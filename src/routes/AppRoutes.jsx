import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Cart from '../pages/Cart'
import CheckOut from '../pages/CheckOut'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Navbar from '../pages/Navbar'
import NotFound from '../pages/NotFound'
import Orders from '../pages/Orders'
import Products from '../pages/Products'
import ProductsDetails from '../pages/ProductsDetails'
import Register from '../pages/Register'
import ProtectedRoutes from './ProtectedRoutes'

const AppRoutesContent = () => {
  const location = useLocation();
  const hideNavbarPages = ['/login', '/register'];
  const shouldHideNavbar = hideNavbarPages.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar/>}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/product/:id" element={<ProductsDetails/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>

        {/* Protected routes */}
        <Route path="/cart" element={<ProtectedRoutes><Cart/></ProtectedRoutes>}/>
        <Route path="/checkout" element={<ProtectedRoutes><CheckOut/></ProtectedRoutes>}/>
        <Route path="/orders" element={<ProtectedRoutes><Orders/></ProtectedRoutes>}/>
        
        
        {/* 404 Not Found */}
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </>
  )
}

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AppRoutesContent/>
    </BrowserRouter>
  )
}

export default AppRoutes;
