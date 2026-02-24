import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUp from '../pages/auth/SignUp'
import Login from '../pages/auth/Login'
import Home from '../pages/dashboard/Home'
import Products from '../pages/dashboard/Products'
import ProductDetails from '../pages/dashboard/ProductDetails'
import Cart from '../pages/dashboard/Cart'
import Checkout from '../pages/dashboard/Checkout'
import PrivateRoute from './PrivateRoute'

const AppRoute = () => {
  return (
    <div>
        <Routes>
        <Route path="/" element={<SignUp/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<PrivateRoute><Home/></PrivateRoute>}/>
        <Route path="/products" element={<PrivateRoute><Products/></PrivateRoute> }/>
        <Route path="/products/:id" element={<PrivateRoute><ProductDetails/></PrivateRoute>}/>
        <Route path="/cart" element={<PrivateRoute><Cart/></PrivateRoute> }/>
        <Route path="/checkout" element={<Checkout/>}/>
      </Routes>
    </div>
  )
}

export default AppRoute