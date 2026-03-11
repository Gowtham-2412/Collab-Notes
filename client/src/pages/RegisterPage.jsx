import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import docs from '../assets/docslogin.jpeg'
import { API_BASE_URL } from '../config/api';

const RegisterPage = () => {

    const [form, setForm] = useState({ username: '', email: '', password: '' })
    const navigate = useNavigate();
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            const res = await axios.post(`${API_BASE_URL}/api/auth/register`, form)
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
        } catch (error) {
            console.error('Registration failed:', error.response?.data?.msg || error.message);
            alert('Registration failed: ' + (error.response?.data?.msg || error.message));
        }


    }
    const handleChange = (e)=> {
        setForm({...form, [e.target.name]: e.target.value})
    }

  return (
    <section className='mx-auto my-10 w-full max-w-5xl rounded-3xl border border-slate-700/60 bg-slate-900/50 p-3 shadow-2xl backdrop-blur-sm'>
      <div className='grid min-h-[74vh] grid-cols-1 overflow-hidden rounded-[22px] md:grid-cols-2'>
        <div className='flex items-center justify-center bg-[#111827] px-6 py-10 sm:px-10'>
          <form onSubmit={handleSubmit} className='w-full max-w-md space-y-6'>
            <div>
              <p className='text-xs uppercase tracking-[0.25em] text-teal-300'>Get Started</p>
              <h1 className='mt-2 text-3xl font-bold text-white'>Create Account</h1>
              <p className='mt-2 text-sm text-slate-400'>Set up your profile and start collaborating in seconds.</p>
            </div>

            <div className='space-y-4'>
              <div>
                <label htmlFor='username' className='mb-2 block text-sm text-slate-200'>Username</label>
                <input id='username' onChange={handleChange} type="text" name='username' value={form.username} placeholder='Choose a username' className='w-full rounded-xl border border-slate-600 bg-slate-800/70 p-3 text-slate-100 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30' required />
              </div>
              <div>
                <label htmlFor='email' className='mb-2 block text-sm text-slate-200'>Email</label>
                <input id='email' onChange={handleChange} type="email" name='email' value={form.email} placeholder='you@example.com' className='w-full rounded-xl border border-slate-600 bg-slate-800/70 p-3 text-slate-100 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30' required />
              </div>
              <div>
                <label htmlFor='password' className='mb-2 block text-sm text-slate-200'>Password</label>
                <input id='password' onChange={handleChange} type="password" name='password' value={form.password} placeholder='Create a strong password' className='w-full rounded-xl border border-slate-600 bg-slate-800/70 p-3 text-slate-100 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30' required />
              </div>
            </div>

            <button type='submit' className='w-full rounded-xl bg-teal-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-teal-400'>Register</button>
            <p className='text-sm text-slate-300'>Already have an account? <Link to='/login' className='font-semibold text-teal-400 hover:text-teal-300'>Sign in</Link></p>
          </form>
        </div>

        <div className='relative hidden md:block'>
          <img src={docs} alt="Online collaboration space" className='h-full w-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-bl from-emerald-900/70 via-slate-900/45 to-cyan-800/30' />
          <div className='absolute bottom-8 left-8 right-8'>
            <p className='text-xs uppercase tracking-[0.35em] text-emerald-100/80'>Team Editing</p>
            <h2 className='mt-3 text-3xl font-semibold text-white'>Build documents with your team.</h2>
            <p className='mt-3 max-w-sm text-sm text-emerald-50/80'>Invite collaborators and keep your notes synced across every device.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
