import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft } from "react-icons/hi";


export default function Medel() {
  const inputref=useRef();
  const [abed,setabed]=useState()

  const hhh=()=>{
    let sss = inputref.current.files[0];
    if(sss){
      let sad = URL.createObjectURL(sss)
      setabed(sad)
      localStorage.setItem('www',sad)
    }
  }
  
  


  return (
    <div className='w-full h-dvh bg-fuchsia-900 fixed top-0 left-0 z-20'>
      <Link to={'/'}><HiOutlineArrowLeft /></Link>

      <input ref={inputref} className=' input' type='file' placeholder='enter your image'/>
      <div>
        <img className='w-[200px] h-[200px]' src={abed} alt="" />

      </div>
      <button onClick={hhh} className='btn bg-amber-300'>hhhhhhhhhhhh</button>

    </div>
  )
}
