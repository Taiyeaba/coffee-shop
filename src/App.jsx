import React from 'react';
import Navbar from './Component/Navbar';
import Banner from './Component/Banner';
import Footer from './Component/Footer';
import About from './Component/About';
import Products from './Component/Products';
import Reviews from './Component/Reviews';
import Menu from './Component/Menu';

const App = () => {
  return (
    <div>
      <div>
        <Navbar/>
        <Banner/>
        <Menu/>
        <About/>
        <Products/>
        <Reviews/>
        <Footer/>
      </div>
    </div>
  );
};

export default App;