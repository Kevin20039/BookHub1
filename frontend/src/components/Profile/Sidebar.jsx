import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineLogout } from 'react-icons/ai';
import {useDispatch} from 'react-redux'
import {authActions} from '../../store/auth'

const Sidebar = ({ data }) => {
  const dispatch=useDispatch()
  const history=useNavigate()
  return (
    <div className="bg-zinc-800 p-4 rounded flex flex-col items-center justify-between h-full">
      
      <div className="flex flex-col items-center justify-center">
        <img src={data.avatar} className="h-[12vh] rounded-full" alt="User Avatar" />
        <p className="mt-3 text-xl text-zinc-100 font-semibold">{data.username}</p>
        <p className="mt-1 text-sm text-zinc-300">{data.email}</p>
        <div className="w-full mt-4 h-[1px] bg-zinc-500"></div>
      </div>

      <div className="w-full flex flex-col items-center justify-center gap-3 mt-6">
        <Link
          to="/profile"
          className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all"
        >
          Favourites
        </Link>
        <Link
          to="/profile/orderHistory"
          className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all"
        >
          Order History
        </Link>
        <Link
          to="/profile/settings"
          className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all"
        >
          Settings
        </Link>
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

export default Sidebar;
