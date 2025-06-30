import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AiOutlineLogout } from 'react-icons/ai';
import { authActions } from '../store/auth';
const AdminDashboard = () => {
  const dispatch=useDispatch()
  const history=useNavigate()
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    url: '',
    price: '',
    desc: '',
    languege: '',
  });
  const [editingBook, setEditingBook] = useState(null);

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    fetchBooks();
    fetchOrders();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get('http://localhost:1000/api/v1/get-all-books');
    setBooks(res.data.data);
  };

  const fetchOrders = async () => {
    const res = await axios.get('http://localhost:1000/api/v1/get-all-orders', { headers });
    setOrders(res.data.data);
  };

  const handleAddBook = async () => {
    await axios.post('http://localhost:1000/api/v1/add-book', newBook, { headers });
    fetchBooks();
  };

  const handleUpdateBook = async () => {
    await axios.put('http://localhost:1000/api/v1/update-book', editingBook, {
      headers: { ...headers, bookid: editingBook._id },
    });
    setEditingBook(null);
    fetchBooks();
  };

  const handleDeleteBook = async (id) => {
    await axios.delete('http://localhost:1000/api/v1/delete-book', {
      headers: { ...headers, bookid: id },
    });
    fetchBooks();
  };

  const handleUpdateStatus = async (id, status) => {
    await axios.put(`http://localhost:1000/api/v1/update-status/${id}`, { status }, { headers });
    fetchOrders();
  };

  return (
    <div className="p-6 bg-zinc-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Book Management */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Books</h2>
        {books.map((book) => (
          <div
            key={book._id}
            className="bg-zinc-800 p-4 rounded-md mb-4 flex justify-between items-center"
          >
            <div>
              <p className="text-xl font-semibold">{book.title}</p>
              <p className="text-sm">{book.author}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditingBook(book)}
                className="bg-blue-500 px-4 py-2 rounded-md text-white hover:bg-blue-600 transition"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDeleteBook(book._id)}
                className="bg-red-500 px-4 py-2 rounded-md text-white hover:bg-red-600 transition"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}

        {/* Add or Edit Book Form */}
        <div className="mt-6 bg-zinc-900 to-blue-600 p-6 rounded-xl shadow-xl">
          <h3 className="text-2xl font-semibold text-white mb-4">
            {editingBook ? 'Edit Book' : 'Add New Book'}
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Title"
              value={editingBook ? editingBook.title : newBook.title}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, title: e.target.value })
                  : setNewBook({ ...newBook, title: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="text"
              placeholder="Author"
              value={editingBook ? editingBook.author : newBook.author}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, author: e.target.value })
                  : setNewBook({ ...newBook, author: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={editingBook ? editingBook.url : newBook.url}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, url: e.target.value })
                  : setNewBook({ ...newBook, url: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="number"
              placeholder="Price"
              value={editingBook ? editingBook.price : newBook.price}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, price: e.target.value })
                  : setNewBook({ ...newBook, price: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <textarea
              placeholder="Description"
              value={editingBook ? editingBook.desc : newBook.desc}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, desc: e.target.value })
                  : setNewBook({ ...newBook, desc: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="text"
              placeholder="Language"
              value={editingBook ? editingBook.languege : newBook.languege}
              onChange={(e) =>
                editingBook
                  ? setEditingBook({ ...editingBook, languege: e.target.value })
                  : setNewBook({ ...newBook, languege: e.target.value })
              }
              className="w-full p-3 bg-zinc-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>
          <button
            onClick={editingBook ? handleUpdateBook : handleAddBook}
            className="w-full mt-4 py-3 bg-green-600 rounded-md text-white text-lg font-semibold hover:bg-green-700 transition"
          >
            {editingBook ? 'Update Book' : 'Add Book'}
          </button>
        </div>
      </div>

      {/* Order Management */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Orders</h2>
        {orders.map((order) => (
          <div key={order._id} className="bg-zinc-800 p-4 rounded-md mb-4">
            <p className="text-xl font-semibold">Order ID: {order._id}</p>
            <p className="text-sm">Username: {order.user.username}</p>
            <p className="text-sm">User Address: {order.user.address}</p>
            <p className="text-sm">Status: {order.status}</p>
            <select
              value={order.status}
              onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
              className="mt-2 p-2 bg-zinc-700 rounded-md text-white"
            >
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
        <button className="bg-zinc-900 w-full mt-6 text-white font-semibold flex items-center justify-center py-2 hover:bg-blue-500 transition-all rounded"
            onClick={()=>{
              dispatch(authActions.logout())
              dispatch(authActions.changeRole('user'))
              localStorage.clear('id')
              localStorage.clear('token')
              localStorage.clear('role')
              history('/')
            }}>
              LogOut <AiOutlineLogout className="ml-3" />
            </button>
    </div>
  );
};

export default AdminDashboard;
