

import React, { useContext, useState } from 'react'
import loginImg from "../images/gamersImg/log.jpg"

import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import { LoginContext } from '../context/LoginContext' // adjust path as needed
import Footer from './footer/Footer'

export default function Login() {
  const { register, handleSubmit, formState } = useForm()
  let { setIsLogin, setUserId } = useContext(LoginContext)
  const navigate = useNavigate()



  const collectformData = async (formData) => {
    try {
      let response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/login`, {
      // let response = await fetch("https://gamersloopland.onrender.com/api/v1/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: 'Invalid email or password',
        })
        // return
      }

      let responseObject = await response.json()
      console.log(responseObject)
      console.log(responseObject.data.id)
      console.log("User Role:", responseObject.data.role);
      // Example: store login info
      setIsLogin(true)
      setUserId(responseObject.data.id)

      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        showConfirmButton: false,
        timer: 1500
      })
      
      
      if (responseObject.data.role === 'Admin'){
        
          navigate("/dashboard")
      }else
      {
        
        navigate("/")

      }
      

    

      

    } catch (error) {
      console.error(error)
      Swal.fire({
        icon: 'error',
        title: 'Server Error',
        text: 'Something went wrong. Please try again later.'
      })
    }
  }

  return (
    <div>
    <div className="card text-bg-dark m-4 position-relative">
      <img src={loginImg} className="card-img" alt="Login" />
      <div className="card-img-overlay d-flex align-items-center justify-content-center">
        <form
          className="p-5 rounded shadow bg-dark bg-opacity-75"
          onSubmit={handleSubmit(collectformData)}
          style={{ width: '100%', maxWidth: '400px' }}
        >
          <h5 className="fs-1 mb-4 text-center">Log In Gamers</h5>

          {/* Email */}
          <label htmlFor="email" className="form-label mt-3">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
          />
          <div className="form-text text-white">
            {formState.errors.email?.type === "required" && 'Email is required'}
            {formState.errors.email?.type === "pattern" && 'Enter a valid email'}
          </div>

          {/* Password */}
          <label htmlFor="password" className="form-label mt-3">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            {...register("password", { required: true, minLength: 1, maxLength: 20 })}
          />
          <div className="form-text text-white">
            {formState.errors.password?.type === "required" && 'Password is required'}
            {formState.errors.password?.type === "minLength" && 'At least 1 character'}
            {formState.errors.password?.type === "maxLength" && 'Max 20 characters'}
          </div>

          {/* Button */}
          <button className="btn btn-light mt-5 w-100" type="submit">
            Log In
          </button>
        </form>
      </div>
      
    </div>
    <Footer/>
    </div>
  )
}
