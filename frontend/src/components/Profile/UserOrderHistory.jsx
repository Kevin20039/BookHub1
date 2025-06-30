import React, { useEffect, useState } from 'react';
import Loader from '../Loader/Loader';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Ensure Link is imported

const UserOrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState([]); // Initialize with an empty array
  const [isLoading, setIsLoading] = useState(true); // Loading state to show loader during fetch

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`http://localhost:1000/api/v1/get-order-history`, { headers });
        setOrderHistory(res.data.data);
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setIsLoading(false); 
      }
    };
    fetch();
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader /> 
      ) : orderHistory.length === 0 ? (
        <div className="h-[80vh] p-4 text-zinc-100">
          <div className="h-[100%] flex flex-col items-center justify-center">
            <h1 className="text-5xl font-semibold text-yellow-300 mb-8">No Order History</h1>
          </div>
        </div>
      ) : (
        <div className="h-[100%] p-0 md:p-4 text-zinc-100">
          <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">Your Order History</h1>

          <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2">
            <div className="w-[3%]">
              <h1 className="text-center">Sr.</h1>
            </div>
            <div className="w-[22%]">
              <h1>Books</h1>
            </div>
            <div className="w-[45%]">
              <h1>Description</h1>
            </div>
            <div className="w-[9%]">
              <h1>Price</h1>
            </div>
            <div className="w-[16%]">
              <h1>Status</h1>
            </div>
            <div className="w-none md:w-[5%] hidden md:block">
              <h1>Mode</h1>
            </div>
          </div>

          {orderHistory.map((items, i) => {
           
            const book = items.book;
            if (!book) {
              return null; 
            }

            return (
              <div
                className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer"
                key={i}
              >
                <div className="w-[3%]">
                  <h1 className="text-center">{i + 1}</h1>
                </div>

                <div className="w-[22%]">
                  <Link to={`/view-book-details/${book._id}`} className="hover:text-blue-300">
                    {book.title}
                  </Link>
                </div>

                <div className="w-[45%]">
                  <h1>{book.desc ? book.desc.slice(0, 50) : ''} ...</h1>
                </div>

                <div className="w-[9%]">
                  <h1>₹{book.price}</h1>
                </div>

                <div className="w-[16%]">
                  <h1 className="font-semibold text-green-500">
                    {items.status === 'Order placed' ? (
                      'Order placed'
                    ) : items.status === 'Canceled' ? (
                      <div className="text-yellow-500">{items.status}</div>
                    ) : (
                      <div className="text-red-500">{items.status}</div>
                    )}
                  </h1>
                </div>

                <div className="w-none md:w-[5%] hidden md:block">
                  <h1 className="text-sm text-zinc-400">COD</h1>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default UserOrderHistory;
