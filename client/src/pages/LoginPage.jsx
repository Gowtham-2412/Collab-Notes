import React, { useContext } from 'react'
import docs from '../assets/docslogin.jpeg'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { API_BASE_URL } from '../config/api'

const LoginPage = () => {

    const [form, setForm] = useState({ email: '', password: '' })
    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            const res = await axios.post(`${API_BASE_URL}/api/auth/login`, form)
            localStorage.setItem('token', res.data.token);
            loginUser(res.data.user);
            navigate('/');
            
        } catch (error) {
            console.error('Login failed:', error.response?.data?.msg || error.message);
            alert('Login failed: ' + (error.response?.data?.msg || error.message));
        }


    }
    const handleChange = (e)=> {
        setForm({...form, [e.target.name]: e.target.value})
    }

  return (
    <section className='mx-auto my-10 w-full max-w-5xl rounded-3xl border border-slate-700/60 bg-slate-900/50 p-3 shadow-2xl backdrop-blur-sm'>
      <div className='grid min-h-[74vh] grid-cols-1 overflow-hidden rounded-[22px] md:grid-cols-2'>
        <div className='relative hidden md:block'>
          <img src={docs} alt="Collaborative documents" className='h-full w-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-tr from-cyan-900/70 via-slate-900/40 to-teal-800/40' />
          <div className='absolute bottom-8 left-8 right-8'>
            <p className='text-xs uppercase tracking-[0.35em] text-cyan-100/80'>Real-Time Notes</p>
            <h2 className='mt-3 text-3xl font-semibold text-white'>Write together, instantly.</h2>
            <p className='mt-3 max-w-sm text-sm text-cyan-50/80'>Jump back into your documents and continue where your team left off.</p>
          </div>
        </div>

        <div className='flex items-center justify-center bg-[#111827] px-6 py-10 sm:px-10'>
          <form onSubmit={handleSubmit} className='w-full max-w-md space-y-6'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-cyan-300'>Welcome Back</p>
              <h1 className='mt-2 text-3xl font-bold text-white'>Sign In</h1>
              <p className='mt-2 text-sm text-slate-400'>Use your account credentials to continue.</p>
            </div>

            <div className='space-y-4'>
              <div>
                <label htmlFor='email' className='mb-2 block text-sm text-slate-200'>Email</label>
                <input id='email' onChange={handleChange} type="email" name='email' value={form.email} placeholder='you@example.com' className='w-full rounded-xl border border-slate-600 bg-slate-800/70 p-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30' required />
              </div>
              <div>
                <label htmlFor='password' className='mb-2 block text-sm text-slate-200'>Password</label>
                <input id='password' onChange={handleChange} type="password" name='password' value={form.password} placeholder='Enter your password' className='w-full rounded-xl border border-slate-600 bg-slate-800/70 p-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30' required />
              </div>
            </div>

            <button type='submit' className='w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400'>Login</button>
            <p className='text-sm text-slate-300'>New here? <Link to='/register' className='font-semibold text-cyan-400 hover:text-cyan-300'>Create an account</Link></p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
