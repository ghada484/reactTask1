import React from "react";
import Navbar from "./Navbar";
import Header from "./Home/Header";
import About from "./Home/About";
import Device from "./Home/Device";
import Age from "./Home/Age";
import Downloads from "./Home/Downloads";
import Appsec from "./Home/Appsec";
import Footer from "./Home/Footer";

function App() {
  return (
    <div>
      <Navbar/>
      <Header/>
      <About/>
      <Device/>
      <Age/>
      <Downloads/>
      <Appsec/>
      <Footer/>
    </div>
  );
}

export default App;
