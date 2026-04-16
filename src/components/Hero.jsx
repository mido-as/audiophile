import hero from "../assets/Headphone_Hero.png"


export default function Hero(){
  return(
    <div className="flex justify-between items-center h-158 px-30 bg-[#0E0E0E]">

        <div className="flex flex-col items-start w-92 h-86.5 justify-between">

            <p className="text-white/50 text-[14px] tracking-[10px]">NEW PRODUCT</p>
            <h1 className="text-white text-[56px] leading-15 font-Manrope font-bold tracking-wider uppercase">XX99 Mark II Headpho</h1>
            <p className="text-white/75 text-[14px]">Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.</p>
           
            <button className="bg-[#D87D4A] hover:bg-[#FBAF85] px-6 py-2 text-white text-[13px] tracking-[1px] uppercase rounded">See Product</button>
        </div>

        <img className="h-158  " src={hero} alt="" />

    </div>
  )
}