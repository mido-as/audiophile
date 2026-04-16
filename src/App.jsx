

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Products from "./components/Products"
import Gallery from "./components/Gallery"
import Info from "./components/Info"
import Footer from "./components/Footer"



import headphone_sec from "./assets/Headphone_sec.png"
import Speaker from "./assets/Speaker.png"
import EARPHONES from "./assets/EARPHONES.png"
import { IoCart } from "react-icons/io5";
import myLogo from "./assets/logo.svg"







export default function App(){
  return(
    <div className="flex justify-center ">
      <div className="container">

        <div className="flex justify-center items-center bg-[#0E0E0E]">
          <div className="w-277.5 h-24 flex justify-between items-center border-b border-[#FFFFFF]/20">
            <img src= {myLogo} alt="" className="w-35.75" />
            <Navbar className="hidden md:block"/>
            <IoCart className="text-white w-8 h-8"/>
          </div>
        </div>

        <Hero />
        <div className="flex justify-center gap-7.5 w-full h-143 items-center">
          <div className="flex justify-between gap-7.5 w-277.5">
            <Products prouct_img = {headphone_sec} prouct_name = "HEADPHONES"/>
            <Products prouct_img = {Speaker} prouct_name = "SPEAKERS"/>
            <Products prouct_img = {EARPHONES} prouct_name = "EARPHONES"/>
          </div>
        </div>
        <Gallery />
        <Info  />
        <Footer />
        

      </div>
    </div>
    
  )
}