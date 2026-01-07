import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Button from './components/Button'

const App = () => {
  return (
    <div className='bg-black h-screen text-white'>
      <Navbar />
      <Button/>
    </div>
  )
}

export default App