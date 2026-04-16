import Speaker from "../assets/Speaker.png"



export default function Gallery(){
  return(
    <div className="w-full flex flex-col justify-between items-center gap-12">

        <div className="w-277.5 h-140 bg-[#D87D4A] rounded flex justify-center items-center gap-20 overflow-hidden">
            <img className="-mb-35 w-100" src={Speaker} alt="" />

            <div className="flex flex-col items-start w-87.5 h-65 justify-between ">
                <h1 className="text-white text-[56px] leading-15 font-Manrope font-bold tracking-wider uppercase">ZX9 SPEAKER</h1>
                <p className="text-white/75 text-[14px]">Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.</p>
                <button className="bg-black px-6 py-2 text-white text-[13px] tracking-[1px] uppercase rounded">See Product</button>
            </div>
        </div>
        <div className=" flex items-center w-277.5 h-80 rounded bg-[url('/src/assets/Speaker_2.png')] bg-no-repeat bg-bottom-right bg-cover bg-[#aeb2b3]">
            <div className=" h-53.75 flex flex-col items-start justify-center ps-25">
                <h2 className="text-black text-[28px] leading-15 font-Manrope font-bold tracking-wider uppercase">ZX7 SPEAKER</h2>
                <button className="border-black border-2 px-6 py-2 text-black text-[13px] tracking-[1px] uppercase rounded">See Product</button>
            </div>
        </div>
        <div className="flex w-277.5 h-80 justify-between">
            <div className="w-135 bg-[url('/src/assets/EARPHONES_22.png')] bg-no-repeat bg-cover rounded"></div>
            <div className="w-135  bg-[#F1F1F1] rounded flex flex-col items-start justify-center ps-25">
                <h2 className="text-black text-[28px] leading-15 font-Manrope font-bold tracking-wider uppercase">YX1 EARPHONES</h2>
                <button className="border-black border-2 px-6 py-2 text-black text-[13px] tracking-[1px] uppercase rounded">See Product</button>
            </div>
        </div>
    </div>
  )
}