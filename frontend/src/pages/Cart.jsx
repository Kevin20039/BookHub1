import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader/Loader'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const navigate = useNavigate()
  const [Cart, setCart] = useState()
  const [Total, setTotal] = useState(0)

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem('token')}`
  }

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("http://localhost:1000/api/v1/get-user-cart", { headers })
        setCart(res.data.data)
      } catch (error) {
        console.error("Error fetching cart data", error)
      }
    }
    fetch()
  }, [])

  const deleteItem = async (id) => {
    try {
      await axios.put(
        `http://localhost:1000/api/v1/remove-from-cart/${id}`,
        {},
        { headers }
      )
      setCart(prev => prev.filter(item => item._id !== id))
    } catch (error) {
      console.error("Error deleting item", error)
    }
  }

  useEffect(() => {
    if (Cart && Cart.length > 0) {
      let total = 0
      Cart.map((items) => {
        total += items.price
      })
      setTotal(total)
    }
  }, [Cart])

  const placeorder = async () => {
    try {
      const response = await axios.post(`http://localhost:1000/api/v1/place-order`, { order: Cart }, { headers })
      alert(response.data.message)
      navigate('/profile/orderHistory')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white px-6 py-10">
      {!Cart && <div className='w-full h-[100%] items-center justify-center'><Loader /></div>}

      {Cart && Cart.length === 0 && (
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-5xl font-bold text-yellow-300">Your Cart is Empty 🛒</h1>
        </div>
      )}

      {Cart && Cart.length > 0 && (
        <>
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-300 mb-8 text-center">🛒 Your Shopping Cart</h1>

          <div className="grid grid-cols-1 gap-6">
            {Cart.map((item, i) => (
              <div
                key={i}
                className="bg-zinc-800 shadow-lg rounded-xl overflow-hidden flex flex-col md:flex-row items-center md:items-start p-4 transition hover:scale-[1.01] hover:shadow-yellow-500/10"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full md:w-40 h-40 object-cover rounded-md mb-4 md:mb-0 md:mr-6"
                />

                <div className="flex flex-col w-full">
                  <h2 className="text-2xl font-semibold mb-2 text-white">{item.title}</h2>

                  <p className="text-zinc-300 hidden lg:block">
                    {item.desc ? item.desc.slice(0, 120) + '...' : 'No description'}
                  </p>
                  <p className="text-zinc-300 block lg:hidden">
                    {item.desc ? item.desc.slice(0, 80) + '...' : 'No description'}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-green-400">₹ {item.price}</span>
                    <button
                      onClick={() => deleteItem(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Total Amount: <span className="text-green-400">₹ {Total}</span>
            </h2>
            <button
              onClick={placeorder}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-full text-lg font-semibold shadow-lg transition"
            >
              📦 Place Your Order
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
