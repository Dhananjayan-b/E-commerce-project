import React, { useState } from 'react';
import Video from './Component/video';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/productdetail";
import Cartpages from "./pages/cartPages";
import Navbar from './Component/navbar';
import About from './Component/About';
import Contact from './Component/Contact';
import Brands from './Component/Brands';

const App = () => {
  const [cart, setCart] = useState([]);

  
   return (
 
    <BrowserRouter>
      <Navbar cartCount={cart.length} />

      <Routes>
        {/* Main page with scroll sections */}
        <Route
          path="/"
          element={
            <>
              <section id="home">
                <Video />
                <Home />
                <hr className='mt-10 container mx-auto border-t border-gray-400'/>
              </section>

              <section
                id="About"
                
              >
                <About />
                  <hr className='mb-6 container mx-auto border-t border-gray-400'/>
              </section>

              <section
                id="Brands"
                
              >
               <Brands />
                  <hr className='mb-6  container mx-auto border-t border-gray-400'/>
              </section>

              <section
                id="contact"
                
              >
                <Contact />
              </section>
            </>
          }
        />

        {/* Other routes */}
        <Route
          path="/product/:id"
          element={<ProductDetail setCart={setCart} cart={cart} />}
        />
        <Route
          path="/cart"
          element={<Cartpages cart={cart} setCart={setCart} />}
        />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;