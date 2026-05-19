import React from 'react'
import Home from './pages/Home'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import AdminPanel from './pages/AdminPanel'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin'
import AddProduct from './pages/AddProduct'
import PageNotFound from './pages/PageNotFound'
import CategoryShow from './pages/CategoryShow'
import OrderPage from './pages/OrderPage'
import UserDetails from './pages/UserDetails'
import AdminOrder from './pages/AdminOrder'
import HoverModal from './components/HoverModal'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import SliderDiscount from './pages/SliderDiscount'

const App = () => {
  return (
    <div >
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/register' element={<RegisterPage/>} />
          <Route path='/login' element={<LoginPage/>} />
          <Route path='/admin' element={<AdminPanel/>} />
          <Route path='/admin-login' element={<AdminLogin/>} />
          <Route path='/add-product' element={<AddProduct/>} />
          <Route path="/categoryshow/:category" element={<CategoryShow />} />
          <Route path='/order/:id' element={<OrderPage/>} />
          <Route path='/admin/user-details' element={<UserDetails/>} />
          <Route path='/admin/admin-order' element={<AdminOrder/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/checkout' element={<Checkout/>} />
          <Route path='/order' element={<Order/>} />
          <Route path='/discount' element={<SliderDiscount/>} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App