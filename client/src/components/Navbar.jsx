import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {
    
    const { isAuthenticated, user, logout } = useContext(AuthContext)
    const [menu, setMenu] = useState(false)

  return (
    <>
        <div className='flex justify-between items-center px-3 py-3'>
            <h1 className='text-white font-bold font-["Ubuntu"] text-3xl'>Collab<span className='text-blue-400 text-[34px]'>Docs</span></h1>
            <Link to={isAuthenticated?'':'/login'}><button onClick={isAuthenticated?logout:undefined} className='py-1 px-2.5 rounded-md bg-blue-400 text-black'>{isAuthenticated?'Logout':'Login'}</button></Link>
        </div>
            {
                isAuthenticated && user &&
                    <div className='rounded-full w-[36px] aspect-square bg-red-500 text-white text-2xl font-bold absolute top-16 right-5'>
                        <div onClick={()=>setMenu(!menu)} className='cursor-pointer'>
                            <p className='flex items-center justify-center'>{user?.username[0]}</p>
                            {menu? 
                                <div className='max-md:hidden absolute top-1/2 border-[0.5px] border-gray-500 right-12 flex flex-col rounded-lg shadow-md shadow-blue-200 justify-center items-center p-3 gap-1 cursor-default bg-[#202124] z-7'>
                                    <h2 className='text-xl font-medium text-gray-300'>{user.username}</h2>
                                    <p className='text-gray-500 text-base'>{user.email}</p>
                                </div>
                            :<></> }
                        </div>
                    </div>
            }
    </>
  )
}

export default Navbar
