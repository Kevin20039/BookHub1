import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../Loader/Loader'
import { GrLanguage } from "react-icons/gr"
import { FaHeart } from "react-icons/fa"
import { FaShoppingCart } from "react-icons/fa"
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FaEdit } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { Link } from 'react-router-dom'


const ViewBookDetail = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)
  const role = useSelector((state) => state.auth.role)
                                                                               
  const { id } = useParams()                                               
                                                                                            
  const [Bookdata, setBookdata] = useState()                   
  useEffect(() => {                                       
    const fetch = async () => {                                                                                            
      const response = await axios.get(`http://localhost:1000/api/v1/get-book-by-id/${id}`)    
                                     
      setBookdata(response.data.data)        
    }   
                                                 
    fetch() 
  }, []) 
  const headers={
    id:localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
    bookid:id,
  }
  const handleFav=async()=>{
     const response=await axios.put("http://localhost:1000/api/v1/add-book-to-fav",{},{headers})
     alert(response.data.message)
  }
  const handleCart=async()=>{
    const response=await axios.put("http://localhost:1000/api/v1/add-to-cart",{},{headers})
    alert(response.data.message)
  }
  
  return  (
    <>
      {Bookdata && (
        <div className='px-4 md:px-12 py-8 bg-zinc-800 flex flex-col md:flex-row gap-8 '>
          <div className='bg-zinc-700 rounded p-4 h-[70vh] lg:h-[88vh] w-full lg:w-3/6 flex flex-col lg:flex-row items-center justify-around gap-8 '>
            <img src={Bookdata.url} alt={Bookdata.title} className=' h-[50vh] lg:h-[70vh] rounded' />
            {isLoggedIn === true && role === "user" &&(
              <div className='flex flex-row lg:flex-col'>
                <button className='bg-white rounded-full text-3xl p-2 mt-4 text-red-600 ' onClick={handleFav}> <FaHeart /></button>
                <button className='bg-white rounded-full text-3xl p-2 mt-4 text-blue-600' onClick={handleCart}><FaShoppingCart /></button>
              </div>)}
              {isLoggedIn === true && role === "admin" &&(
              <div className='flex flex-row lg:flex-col'>
                <Link to='/Adprofile'className='bg-white rounded-full text-3xl p-2 mt-4 text-red-600 '> <FaEdit /></Link>
                <Link to='/Adprofile' className='bg-white rounded-full text-3xl p-2 mt-4 text-blue-600'><MdDelete /></Link>
              </div>)}

          </div>

          <div className='p-4 w-3/6'>
            <h1 className='text-4xl text-zinc-300 font-semibold'>{Bookdata.title}</h1>
            <p className='text-zinc-400 mt-1 '>by {Bookdata.author}</p>
            <p className='text-zinc-500 mt-4 text-xl'> {Bookdata.desc}</p>
            <p className='flex mt-4 items-center justify-start text-zinc-400'><GrLanguage className='me-3' />{Bookdata.
              languege
            }</p>
            <p className='mt-4 text-zinc-100 text-3xl font-semibold'>Price : ₹{Bookdata.price}</p>
          </div>

        </div>
      )}{
        !Bookdata && (
          <div className='h-screen bg-zinc-800 flex items-center justify-center'>
            <Loader />
          </div>
        )
      }
    </>
  )
}

export default ViewBookDetail
