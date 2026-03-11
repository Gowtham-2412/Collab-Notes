import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NotePage from './pages/NotePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='px-4 bg-[#202124] min-h-screen'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<LoginPage/>} />
        <Route path='/register' element={<RegisterPage/>} />
        <Route path='/note/:id' element={<NotePage/>} />
      </Routes>
    </div>
  )
}

export default App
