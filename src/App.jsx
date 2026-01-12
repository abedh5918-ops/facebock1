import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './assets/Header'
import Home from './assets/Home'
import Homepadge from './assets/Homepadge'
import Medel from './assets/Medel'

export default function App() {
  return (
    <div className='w-full h-dvh'>
      <BrowserRouter>
         
        
         <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/1' element={<Homepadge></Homepadge>}></Route>
          <Route path='/2' element={<Medel></Medel>}></Route>
           
         </Routes>
      </BrowserRouter>

    </div>
  )
}
