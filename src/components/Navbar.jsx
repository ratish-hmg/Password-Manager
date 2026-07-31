import React from 'react'
import { NavLink} from 'react-router-dom'


const Navbar = () => {
  return (
    <nav className='bg-slate-700 h-15 flex items-center justify-around  md:justify-center md:gap-80'>

        <div className="logo font-bold text-2xl text-white text-shadow-indigo-400">
            <span className='text-green-400'>&lt;</span>
            <span>PassWordu</span>
            <span className='text-yellow-300'>/&gt;</span>
        </div>


         <button  className="logo bg-green-600 rounded-full text-white flex items-center py-1 gap-1 px-2 cursor-pointer ring-2 ring-white">
          <img className='w-9 ' src="icons/github.svg" alt="error" />
          <a href='https://github.com/ratish-hmg' className='text-2xl font-bold'>GitHub</a>
         </button>


          <div className='flex font-bold text-2xl text-white text-shadow-indigo-400 gap-5 cursor-pointer '>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/signup">SignUp</NavLink>
        </div>
    </nav>
  )
}

export default Navbar
