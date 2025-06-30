import React, { useEffect } from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import {  Routes, Route } from 'react-router-dom'
import AllBooks from './pages/AllBooks'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import ViewBookDetail from './components/ViewBookDetail/ViewBookDetail'
import { useDispatch, useSelector } from 'react-redux'
import { authActions } from './store/auth'
import Favourites from './components/Profile/Favourites'
import UserOrderHistory from './components/Profile/UserOrderHistory'
import Settings from './components/Profile/Settings'
import AdminDashboard from './pages/AdminDashboard'

const App = () => {
  const dispatch=useDispatch()
  const role=useSelector((state)=>state.auth.role)
  useEffect(()=>{
    if(
      localStorage.getItem('id')&&
      localStorage.getItem('tokem')&&
      localStorage.getItem('role')
    ){
      dispatch(authActions.login)
      dispatch(authActions.changeRole(localStorage.getItem('role')))
    
  }},[])

  
  return (
    <div className='bg-zinc-800'>
     
        <Navbar />
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route  path='/all-books' element={<AllBooks/>} />
          <Route  path='/Login' element={<Login/>} />
          <Route  path='/signup' element={<Signup/>} />
          <Route  path='/cart' element={<Cart/>} />
          <Route  path='/profile' element={<Profile/>}>
          <Route index element={<Favourites/>}/>
          <Route path='/profile/orderHistory' element={<UserOrderHistory/>}/>
          <Route path='/profile/settings' element={<Settings/>}/>
          
          
          </Route> 
          <Route path='//Adprofile' element={<AdminDashboard/>}/>
          <Route path='/view-book-details/:id' element={<ViewBookDetail/>}/>
        </Routes>   
        <Footer />
    
 
                        

    </div>
  )
}

export default App
