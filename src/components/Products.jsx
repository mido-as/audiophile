
export default function Products(props){
  return(
     <div className="w-87.5 h-50 bg-[#F1F1F1] flex justify-center rounded">
        <div className="w-[50%] flex flex-col items-center justify-between -mt-20 pb-8">
            <div className="w-30 h-40 flex justify-center items-center"><img src={props.prouct_img} alt="" /></div>
            <h2 className="font-bold tracking-[2px]">{props.prouct_name}</h2>
            <p className="text-black/50 uppercase">Shop <span className="text-[#D87D4A] px-2">&#x276F;</span></p>
        </div>
    </div>
  )
}