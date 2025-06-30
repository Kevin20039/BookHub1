import React ,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {authActions} from "../store/auth"
import { useDispatch } from 'react-redux'

const Login = () => {
  const [Value,setValues]=useState({
    username:'',
  
    password:'',
  
  })
 const navigate=useNavigate()
 const dispatch=useDispatch()
  const change=(e)=>{
    const {name,value}=e.target 
    setValues({...Value,[name]:value})
  }
  const submit=async ()=>{
    try {
      if(Value.username===""||Value.password===""){
       alert("All fields are required")
      }
      else{
        const response=await axios.post("http://localhost:1000/api/v1/sign-in",Value)
        console.log(response.data)
        dispatch(authActions.login())
        dispatch(authActions.changeRole(response.data.role))
        localStorage.setItem("id",response.data.id)
        localStorage.setItem("token",response.data.token)
        localStorage.setItem("role",response.data.role)
        navigate("/profile")

       // navigate("/Login") 

      }
    } catch (error) {
      alert(error.response.data.message)
    }
  }
  return (
    <div className='min-h-screen bg-zinc-900 px-12 py-8 flex items-center justify-center'>
      <div className='bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6'>
        <p className='text-zinc-200 text-xl'>Login</p>
        <div className='mt-4'>
          <div>
            <label htmlFor="username" className='text-zinc-400'>Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="username"
              value={Value.username}
              onChange={change}
              className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
              required
            />
          </div>
          <div className='mt-4'>
            <label htmlFor="password" className='text-zinc-400'>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="password"
              value={Value.password}
              onChange={change}
              className='w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none'
              required
            />
          </div>
          <div className='mt-4'>
            <button className='w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-800 ' onClick={submit}>
              LogIn
            </button>
          </div>

          {/* Or and Sign Up */}
          <div className='text-center mt-4 text-zinc-400'>
            <p className='mb-2'>Or</p>
            <p>
              Don&apos;t have an account?{' '}
              <a href="/signup" className='text-blue-500 hover:underline'>Sign Up</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
