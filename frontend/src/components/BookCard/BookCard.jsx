import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BookCard = ({ data,favourite }) => {
  const headers={
    id:localStorage.getItem('id'),
    authorization:`Bearer ${localStorage.getItem('token')}`,
    bookid: data._id,
  }
  const handleRemovebook=async()=>{
    const response=await axios.put(
      "http://localhost:1000/api/v1/remove-book-from-fav",{},{headers}
    )
    alert(response.data.message)
  }
  return (
    <div className='w-[220px] m-3 bg-zinc-800 rounded-2xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-300 flex flex-col justify-between'>

     
      <Link to={`/view-book-details/${data._id}`}>
        <div className='bg-zinc-900 p-4 flex flex-col items-center'>
          <img
            src={data.url}
            alt={data.title}
            className='h-[200px] w-full object-contain rounded'
          />
          <div className='mt-4 text-center'>
            <h2 className='text-lg font-semibold text-zinc-100 truncate'>
              {data.title}
            </h2>
            <p className='text-sm text-zinc-400 mt-1'>by {data.author}</p>
            <p className='text-sm text-emerald-400 mt-2 font-medium'>₹{data.price}</p>
          </div>
        </div>
      </Link>

      {favourite&&(
      <div className='bg-zinc-900'>
      <button
        onClick={handleRemovebook}
        className='bg-yellow-200 font-semibold px-4 py-2 rounded border border-yellow-400 text-yellow-700 mt-4'
      >
        Remove from Favourites
      </button>
      </div>)}
    </div>
  );
};

export default BookCard;
