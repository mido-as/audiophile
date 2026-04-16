import Navbar from "./Navbar";
import { TiSocialTwitter } from "react-icons/ti";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import myLogo from "../assets/logo.svg"





export default function Footer(){
  return(
    <div className="container flex flex-col items-center justify-between h-91.25 bg-[#101010] pb-12 pt-20">
        <div className="w-277.5  flex justify-between items-center ">
            <img src= {myLogo} alt="" className="w-35.75" />
            <Navbar />
        </div>
        <div className="w-277.5 flex items-end justify-between">
            <p className="text-white/50 text-[15px] w-135">Audiophile is an all in one stop to fulfill your audio needs. 
                We're a small team of music lovers and sound specialists who 
                are devoted to helping you get the most out of personal audio. 
                Come and visit our demo facility - we’re open 7 days a week.</p>
            <div className="text-white flex gap-4">
                < TiSocialTwitter className = "hover:text-[#D87D4A] "  />
                < FaFacebookSquare className = "hover:text-[#D87D4A]"  />
                < FaInstagram className = "hover:text-[#D87D4A]"  />
            </div>
           
        </div>
        <p className="text-white/50 text-[15px] w-277.5 " >Copyright 2021. All Rights Reserved</p>
    </div>
  )
}