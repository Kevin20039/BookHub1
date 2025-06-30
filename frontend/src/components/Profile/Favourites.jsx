import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BookCard from '../BookCard/BookCard'

const Favourites = () => {
  const [Fav,setFav]=useState([])
  const headers={
    id:localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  }
  useEffect(()=>{
   const fetch=async ()=>{
    const response=await axios.get("http://localhost:1000/api/v1/get-favourite-books",{headers})
    setFav(response.data.data)
   }
   fetch()
  },[Fav])
  return (
    <div className='flex  flex-col md:flex-row'>
      {Fav.length === 0 && <div className='text-3xl text-yellow-200 font-semibold'>No Favourite Books</div>}
      {Fav && Fav.map((items,i)=><div key={i}><BookCard data={items} favourite={true}/></div>)}
    </div>
  )
}

export default Favourites
