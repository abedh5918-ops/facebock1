import { TiDelete } from "react-icons/ti";
import { BiSolidLike  } from "react-icons/bi";
import { RiEmotionUnhappyFill } from "react-icons/ri";
import { FaHeart } from "react-icons/fa6";
import { RiEmotionLaughLine } from "react-icons/ri";
import { FaRegComment } from "react-icons/fa";






import { useState } from "react";


export default function Homepadge({theimges}) { 
  const [show,setshow]=useState(false)  
  return (    
            <div className="w-full bg-white p-3 my-5 flex flex-col gap-3 shadow-2xl">
              <div className="flex justify-between">
                <TiDelete className="text-5xl cursor-pointer" />
                <img className="w-15 h-15 rounded-[50%]" src="src/assets/imajes/IMG-20250709-WA0060.jpg" alt="" />

              </div>
              <img className="w-full h-dvh" src={theimges.image} alt="" />
              <div className="flex justify-between w-full ">
                <FaRegComment className="text-4xl" />

                <button 
                
                 >
                  <BiSolidLike 
                     onMouseEnter={()=>{setshow(true)}}
                     onMouseLeave={()=>{setshow(false)}}

                   className="w-10 text-5xl text-blue-700 translate-x-20 " ></BiSolidLike>
                  <div className={`${show ? "opacity-100 flex gap-1   duration-[0.6s] " : "flex flex-none opacity-0 " }`}>
                    <BiSolidLike className="text-4xl text-blue-700 " />
                    <FaHeart className="text-4xl text-red-600 "/>
                    <RiEmotionLaughLine className="text-4xl text-yellow-400 "/>
                    <RiEmotionUnhappyFill className="text-4xl text-red-600 "/>
                  </div>



                </button>


              </div>
            </div>
              
  )
}
