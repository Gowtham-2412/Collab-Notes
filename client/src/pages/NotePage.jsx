import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { io } from 'socket.io-client'
import axios from 'axios';
import copybtn from '../assets/copybtn.svg'
import trash from '../assets/deletebtn.svg'
import dropdown from '../assets/dropdownarrow.svg'
import { useRef } from 'react';
import { API_BASE_URL, SOCKET_URL } from '../config/api';


const NotePage = () => {
  const socketRef = useRef(null);


  const { id } = useParams()
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const navigate = useNavigate();
  const [list, setList] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [])

  useEffect(() => {

    socketRef.current = io(SOCKET_URL);
    const fetchNote = async () => {
      try {
        console.log("Fetching note with ID:", id);
        const res = await axios.get(`${API_BASE_URL}/api/notes/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setNote(res.data);
        setContent(res.data.content);
      } catch (error) {
        console.error("Error fetching note:", error.response?.data || error.message);
        alert('Failed to load Note')
        navigate('/');
      }
    }
    fetchNote();
    socketRef.current.emit('join-note', id);

    socketRef.current.on('receive-changes', (newContent) => {
      console.log(newContent)
      setContent(newContent);
    });
    return () => {
      socketRef.current.off('receive-changes')
      socketRef.current.disconnect();
    };
  }, [id])

  const handleChange = (e) => {
    const value = e.target.value;
    setContent(value);
    socketRef.current.emit('send-changes', { noteId: id, content: value });
  };

  const handleSave = async () => {
    try {
      await axios.put(`${API_BASE_URL}/api/notes/${id}`, { content }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      alert("Note Saved")
    } catch (error) {
      console.log(error)
      alert("Save Failed")
    }
  }
  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      navigate('/');
    } catch (error) {
      console.log(error)
      alert("Unable to Delete")
    }
  }


  return (
    <div className='mx-auto px-3 py-14'>
      <div className='flex justify-between items-center px-2'>
        <div className='flex gap-3'>
          <h1 className='text-slate-200 text-xl font-medium'>{note?.title}</h1>
          <div className='max-w-36 text-white border bg-transparent flex flex-col gap-1.5'>
            <p className='flex items-center justify-between p-1.5 gap-1'>Collaborators <img src={dropdown} alt="" className="w-5 -rotate-90 bg-gray-300 rounded-full p-[2px] cursor-pointer" onClick={() => setList(!list)} /></p>
            <div className='flex flex-col gap-1'>

              {
                list&& note?.collaborators.map((collaborator, index) =>{
                  return(
                    <div key={index} className='flex items-center p-1.5 gap-2 pt-0 justify-between z-5 '>
                      <p className='overflow-x-hidden text-xs text-gray-100'>{collaborator}</p>
                      <img src={trash} alt="" className='w-5 rounded-full bg-gray-300 p-px '/>
                    </div>
                  )
                })
              }
                
            </div>
          </div>
        </div>
        <div className='hidden sm:flex items-center gap-3'>
          <img src={copybtn} alt="" className='w-5 bg-slate-300 rounded-xl p-[2px] cursor-pointer' onClick={() => {
            navigator.clipboard.writeText(id);
            alert("Room id copied");
          }} />
          <button className='w-14 p-1 bg-blue-500 text-black font-medium' onClick={handleSave}>
            Save
          </button>
          <button className='w-14 p-1 border border-gray-200 bg-transparent text-slate-100 font-medium' onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
      <textarea placeholder='Add Your Content here...' onChange={handleChange} value={content}
        className='w-full h-[70vh] p-4 mt-4 rounded-md border border-gray-300 text-lg bg-[#1e1e1e] text-white' />

    </div>
  )
}

export default NotePage
