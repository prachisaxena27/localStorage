import { useState, React } from 'react'
import Nav from './Nav'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './Product'
import Signup from './Signup'


function App() {



 

  return (
    <>
    




      <BrowserRouter>
          <Nav/>
      <Routes>

        <Route path='/product' element={<Product/>}/>
                <Route path='/signup' element={<Signup/>}/>

      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
