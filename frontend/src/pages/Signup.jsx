import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const Signup = () => {
  const [Value,setValues]=useState({
    username:'',
    email:'',
    password:'',
    address:'',
  })
 const navigate=useNavigate()
  const change=(e)=>{
    const {name,value}=e.target 
    setValues({...Value,[name]:value})
  }
  const submit=async ()=>{
    try {
      if(Value.username===""||Value.email===""||Value.password===""||Value.address===""){
       alert("All fields are required")
      }
      else{
        const response=await axios.post("http://localhost:1000/api/v1/sign-up",Value)
        alert(response.data.message)
        navigate("/Login")
      }
    } catch (error) {
      alert(error.response.data.message)
    }
  }
  return (
    <div className='h-auto bg-zinc-900 px-12 py-8 flex items-center justify-center'>
      <div className='bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6'>
      <p className='text-zinc-200 text-xl'>Sign Up</p>
      <div className='mt-4'>
        <div>
          <label htmlFor="" className='text-zinc-400'>Username</label>
          <input type="text"className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none ' placeholder='username' name='username' value={Value.username} onChange={change} required />
          </div>
          <div className='mt-4'>
            <label htmlFor="" className='text-zinc-400'>Email</label>
            <input type="email" className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none' placeholder='email' name='email' value={Value.email} onChange={change} required />
        
          
        </div>
        <div className='mt-4'>
          <label htmlFor="" className='text-zinc-400 '>Password</label>
          <input type="password" className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none' placeholder='password' name='password' value={Value.password} onChange={change} required />
        </div>
        <div className='mt-4'>
          <label htmlFor="" className='text-zinc-400 '>Address</label>
          <textarea className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none' placeholder='address' name='address' rows='5' value={Value.address} onChange={change} required />
        </div>
        <div className='mt-4'>
          <button className='w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-800' onClick={submit}>Sign Up</button>

        </div>
        <div className='text-center mt-4 text-zinc-400'>
  <p className='mb-2'>Or</p>
  <p>
    Already have an account?{' '}
    <a href="/Login" className='text-blue-500 hover:underline'>LogIn</a>
  </p>
</div>

      </div>

      </div>
      
    </div>
  )
}

export default Signup
