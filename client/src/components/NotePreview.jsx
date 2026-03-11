import React from 'react'
import { useNavigate } from 'react-router-dom'
import editbtn from '../assets/editbtn.svg'
import deletebtn from '../assets/deletebtn.svg'
import axios from 'axios'
import { API_BASE_URL } from '../config/api';

const NotePreview = ({note}) => {
  const navigate = useNavigate();
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      window.location.reload();
    } catch (error) {
      console.log(error.response?.data || error.message)
      alert("Unable to Delete")
    }
  }

  return (
    <>
        <div className='my-3 h-20 w-full max-w-3xl rounded-lg bg-gray-900 p-3 px-6 text-white shadow-md'>
          <div className='flex justify-between items-center'>
            <h2 className='text-xl font-semibold text-left'>{note.title}</h2>
            <div className='flex gap-3'>
              <img onClick={()=>navigate(`/note/${note._id}`)} src={editbtn} alt="" className='w-6 cursor-pointer bg-gray-500 rounded-full p-[2px] '/>
              <img onClick={()=>handleDelete(note._id)} src={deletebtn} alt="" className='w-6 cursor-pointer bg-gray-500 rounded-full p-[2px] '/>
            </div>
          </div>
        </div>
    </>
  )
}

export default NotePreview
