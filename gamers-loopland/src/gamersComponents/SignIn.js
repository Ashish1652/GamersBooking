

import React from 'react';
import signIn from "../images/gamersImg/log.jpg";
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Footer from './footer/Footer';

export default function SignIn() {
    let navigate = useNavigate();

    const { register, handleSubmit, formState } = useForm();

    const registerUser = async (data) => {
        try {
            const requestBody = {
                name: data.name,
                email: data.email,
                password: data.password,
                role: data.role
            };

            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/users/register`, {
            // const response = await fetch("https://gamersloopland.onrender.com/api/v1/users/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(requestBody)
            });

            if (response.ok) {
                const result = await response.json();
                console.log("Success:", result);
                alert("User registered successfully!");
                navigate("/login");
            } else {
                // Read error message from backend
                const errorData = await response.json();

                // Backend sends 'Email already exists' (adjust this check if your backend uses different message)
                if (errorData.message && errorData.message.toLowerCase().includes("email")) {
                    alert("This email is already registered!");
                } else {
                    alert(errorData.message || "Something went wrong!");
                }

                console.error("Failed:", response.status, errorData);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Server not responding");
        }
    };


    
    return (
        <div>
        <div className="card text-bg-dark m-4 position-relative">
            <img src={signIn} className="card-img" alt="Login" />
            <div className="card-img-overlay d-flex align-items-center justify-content-center">
                <form
                    className="p-5 rounded shadow bg-dark bg-opacity-75"
                    onSubmit={handleSubmit(registerUser)}
                    style={{ width: '100%', maxWidth: '400px' }}
                >
                    <h5 className="fs-1 mb-4 text-center">Sign In Gamers</h5>

                    {/* Name */}
                    <label htmlFor="name" className="form-label mt-3">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        {...register("name", { required: true, minLength: 1, maxLength: 20 })}
                    />
                    <div className="form-text text-white">
                        {formState.errors.name?.type === "required" && 'Name is required'}
                        {formState.errors.name?.type === "minLength" && 'At least 1 characters'}
                        {formState.errors.name?.type === "maxLength" && 'Max 20 characters'}
                    </div>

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
                        {...register("password", { required: true, minLength: 4, maxLength: 20 })}
                    />
                    <div className="form-text text-white">
                        {formState.errors.password?.type === "required" && 'Password is required'}
                        {formState.errors.password?.type === "minLength" && 'At least 4 characters'}
                        {formState.errors.password?.type === "maxLength" && 'Max 20characters'}
                    </div>

                    {/* Role */}
                    <label className="form-label mt-3">Select Role</label>
                    <select className="form-select" {...register("role")}>
                        <option value="Gamer">Gamer</option>
                        <option value="Admin">Admin</option>
                    </select>

                    <button className="btn btn-light mt-4 w-100" type="submit">
                        Create Account
                    </button>
                </form>
            </div>
           
        </div>
        
        <Footer/>
        </div>
    );
}

