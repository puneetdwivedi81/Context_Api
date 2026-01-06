import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar'
import Herosection from './Component/Herosection'
import BalanceState from './Context/BalanceState'

function App() {
  

  return (
    <BalanceState>
   
   <div className='bg-gray-800  min-h-screen'>
       <Navbar/>
    <Herosection/>
   </div>
  


    </BalanceState>
  )
}

export default App
