import laptop from "../assets/Laptop.png"


export default function Info(){
  return(
    <div className="flex justify-between items-center h-200 px-30 ">
        <div className="w-277.5 flex justify-between items-center">
            <div className="w-[40%] flex flex-col gap-5">
                <h2 className="text-black text-[40px] leading-12 font-Manrope font-bold tracking-wider uppercase">Bringing you the <span className="text-amber-600">best</span> audio gear</h2>
                <p className="text-black/50">Located at the heart of New York City, Audiophile is the premier
                     store for high end headphones, earphones, speakers, 
                     and audio accessories. We have a large showroom and
                      luxury demonstration rooms available for you to browse 
                      and experience a wide range of our products. Stop by our
                      store to meet some of the fantastic people who make 
                      Audiophile the best place to buy your portable audio equipment.</p>
            </div>
            <div className="w-135 h-147 rounded bg-[url('/src/assets/Laptop.png')] bg-no-repeat bg-contain grayscale"></div>
        </div>
        
          
    </div>
  )
}