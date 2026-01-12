import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div className='w-full h-[40px] mb-[40px] bg-black/80 flex justify-center items-center position fixed top-0 left-0'>
        <nav className='flex gap-3 text-2xl text-white '>
            <Link to="/1">left</Link>
            <Link to="/2"> medel</Link>
            <Link to="/3">right</Link>
        </nav>

    </div>
  )
}
