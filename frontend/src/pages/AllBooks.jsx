import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'


const AllBooks = () => {
  const [Bookdata,setBookdata]=useState()
  useEffect(()=>{
      const fetch=async()=>{
         const response= await axios.get("http://localhost:1000/api/v1/get-all-books")
         console.log(response.data.data)
         setBookdata(response.data.data)
      }

      fetch()
  },[])
  return (
    <div className='min-h-screen bg-zinc-800  px-12 py-8 text-white'>
      <h4 className='text-3xl text-yellow-100'>All Books</h4>
      {!Bookdata && <div className='items-center justify-center flex'><Loader /></div>}
      <div className='my-4 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>

        {Bookdata && Bookdata.map((items, i) => (
          <div key={i}>
            <BookCard data={items} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllBooks
