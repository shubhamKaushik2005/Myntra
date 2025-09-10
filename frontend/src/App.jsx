import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './login';
import Signup from './signup';
import Dashboard from './Dashboard';
import MyntraClone from './MyntraClone';
import About from './About';
// import Card from './Card';
import Cart from './Cart';
import AddBlog from './AddBlog';
import AddDelete from './AddDelete';
import UpdateBlog from './UpdateBlog';
import Men from './views/Men';
import Women from './views/Women';
import Kids from './views/Kids';
import Footwear from './views/Footwear';
import Nav from './components/Nav';
import Beauty from './views/Beauty';
import Checkout from './components/Checkout';
import Address from './components/Address';
import Adspages from './Adspages';
import AddAddress from './components/AddAddress';
import Order from './Order';

function App() {
  return (
    <Router>
      <Nav/>
      <Routes>
        <Route path="/" element={<MyntraClone />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about/:id" element={<About />} />
        {/* <Route path="/card" element={<Card />} /> */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/addblog" element={<AddBlog />} />
        <Route path="/adddelete" element={<AddDelete />} />
        <Route path="/edit/:id" element={<UpdateBlog />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/footwear" element={<Footwear />} />
        <Route path="/beauty" element={<Beauty/>} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/address/edit/:id" element={<Address/>} />
        <Route path="/adspages" element={<Adspages/>} />
        <Route path="/addaddress" element={<AddAddress/>} />
        <Route path="/order" element={<Order/>} />
      </Routes>
    </Router>
  );
}

export default App;
