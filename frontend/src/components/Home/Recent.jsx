import React, { useEffect, useState } from 'react'
import axios from 'axios'
import BookCard from '../BookCard/BookCard'
import Loader from '../Loader/Loader'

const Recent = () => {
    const [Bookdata,setBookdata]=useState()
    useEffect(()=>{
        const fetch=async()=>{
           const response= await axios.get("http://localhost:1000/api/v1/get-recent-books")
           console.log(response.data.data)
           setBookdata(response.data.data)
        }

        fetch()
    },[])
   
  return (
    <div className='mt-8 px-4 mb-0 py-0 '>
  <h4 className='text-3xl text-yellow-100'>Recently added books</h4>
  {!Bookdata && <div className='items-center justify-center flex'><Loader/></div>}
  <div className='my-4 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4 items-center justify-center'>
    
    {Bookdata && Bookdata.map((items, i) => (
      <div key={i}>
        <BookCard data={items} />
      </div>
    ))}
  </div>
</div>

  )
}

export default Recent
