import React from 'react'
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';   
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './pages/home';
import Cart from './pages/cart';
import Checkout from './pages/checkout';
import Admin from './pages/admin';
import "./App.css" ;

function App() {
  return (
     <BrowserRouter>
    <Header 
      link={[
        { name: "Shop", path: "/" },
        { name: "Cart", path: "/cart" },
        { name: "Checkout", path: "/checkout"},
        { name: "Admin", path: "/admin"},
      ]}
    />
      <Routes>
        <Route path={"/"} element={<Home/>}/>
        <Route path={"/cart"} element={<Cart/>}/>
        <Route path={"/checkout"} element={<Checkout/>}/>
         <Route path={"/admin"} element={<Admin/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;