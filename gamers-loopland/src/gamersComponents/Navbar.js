import React, { useContext } from 'react'
import { LoginContext } from '../context/LoginContext'
import { NavLink } from 'react-router-dom'
import logo from '../images/gamers-loopland-logo.png'

export default function Navbar() {
    let { isLogin, setIsLogin, setUserId } = useContext(LoginContext)
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark black">
                <div className="container-fluid">
                    <NavLink to={'/'}>
                        <img src={logo} alt='GamersLoopland' width={70} />
                    </NavLink>
                    {/* <a className="navbar-brand" href="#">Navbar</a> */}
                    <NavLink className="navbar-brand mx-2" to={'/'}>Gamers Loopland</NavLink>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            {/* {isLogin && <>
                                <li className="nav-item">
                                    <NavLink className="nav-link active mx-2" to={'/booking'}>Booking</NavLink>
                                </li>
                            </>}

                            {
                                !isLogin && <>
                                    <li className="nav-item">
                                        <NavLink className="nav-link active mx-2" to={'/booking'}>Booking</NavLink>
                                    </li>

                                </>
                            } */}

                            <li className="nav-item">
                                {isLogin ? (
                                    <NavLink className="nav-link  active mx-2" to="/booking">
                                        Book
                                    </NavLink>
                                ) : (
                                    <span
                                        className="nav-link mx-2 disabled text-muted"
                                        style={{ cursor: "not-allowed" }}
                                        onClick={() => alert("Please login to access Booking")}
                                    >
                                        Book
                                    </span>
                                )}
                            </li>


                            <li className="nav-item">
                                {isLogin ? (
                                    <NavLink className="nav-link  active mx-2" to={"userBookings"}>
                                        All Bookings
                                    </NavLink>
                                    
                                    
                                ) : (
                                    <span
                                        className="nav-link mx-2 disabled text-muted"
                                        style={{ cursor: "not-allowed" }}
                                        onClick={() => alert("Please login to access Booking")}
                                    >
                                        All Bookings
                                    </span>
                                )}
                            </li>

                            

                            <li className="nav-item">
                                <NavLink className="nav-link active mx-2" to={'/games'}>Games</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link active mx-2" to={'/events'}>Events</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link active mx-2" to={'/about'}>About</NavLink>
                            </li>
                            






                            
                        </ul>
                    </div>

                </div>
                <div>
                    <ul className="navbar-nav">
                        {
                            !isLogin && <>
                                <li className="nav-item">
                                    <NavLink className="nav-link active mx-2" to={'/signIn'}>SignIn</NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink className="nav-link active mx-2" to={'/logIn'}>Login</NavLink>
                                </li>

                            </>
                        }

                        {
                            isLogin && <>
                                <li className="nav-item">
                                    <NavLink className="nav-link active mx-2" onClick={() => {
                                        setIsLogin(false)
                                        setUserId(null)
                                    }} to={'/'}>Logout</NavLink>

                                </li>
                            </>
                        }





                    </ul>

                </div>
            </nav>
        </div>
    )
}

// without swal


// import React, { useContext, useEffect } from 'react'
// import loginImg from "D:/ITVedant/My Project/gamers-loopland/src/images/gamersImg/log.jpg"
// import { useNavigate } from 'react-router-dom'
// import { useForm } from 'react-hook-form'
// import { LoginContext } from '../context/LoginContext'

// export default function Login() {
//   const { register, handleSubmit, formState } = useForm()
//   let { isLogin, setIsLogin, setUserId } = useContext(LoginContext)
//   const navigate = useNavigate()

//   // Redirect if already logged in
//   useEffect(() => {
//     if (isLogin) {
//       navigate('/dashboard') // change route as needed
//     }
//   }, [isLogin, navigate])

//   const collectformData = async (formData) => {
//     try {
//       let response = await fetch("http://localhost:8080/api/v1/users/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData)
//       })

//       if (!response.ok) {
//         alert("Invalid email or password")
//         return
//       }

//       let responseObject = await response.json()
//       setIsLogin(true)
//       setUserId(responseObject.id)

//       alert("Login Successful!")
//       navigate('/dashboard')

//     } catch (error) {
//       alert("Server Error. Please try again later.")
//       console.error(error)
//     }
//   }

//   return (
//     <div className="card text-bg-dark m-4 position-relative">
//       <img src={loginImg} className="card-img" alt="Login" />
//       <div className="card-img-overlay d-flex align-items-center justify-content-center">
//         <form
//           className="p-5 rounded shadow bg-dark bg-opacity-75"
//           onSubmit={handleSubmit(collectformData)}
//           style={{ width: '100%', maxWidth: '400px' }}
//         >
//           <h5 className="fs-1 mb-4 text-center">Log In Gamers</h5>

//           {/* Email */}
//           <label htmlFor="email" className="form-label mt-3">Email</label>
//           <input
//             type="email"
//             className="form-control"
//             id="email"
//             {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
//           />
//           <div className="form-text text-white">
//             {formState.errors.email?.type === "required" && 'Email is required'}
//             {formState.errors.email?.type === "pattern" && 'Enter a valid email'}
//           </div>

//           {/* Password */}
//           <label htmlFor="password" className="form-label mt-3">Password</label>
//           <input
//             type="password"
//             className="form-control"
//             id="password"
//             {...register("password", { required: true, minLength: 1, maxLength: 20 })}
//           />
//           <div className="form-text text-white">
//             {formState.errors.password?.type === "required" && 'Password is required'}
//             {formState.errors.password?.type === "minLength" && 'At least 1 character'}
//             {formState.errors.password?.type === "maxLength" && 'Max 20 characters'}
//           </div>

//           <button className="btn btn-light mt-5 w-100" type="submit">
//             Log In
//           </button>
//         </form>
//       </div>
//     </div>
//   )
// }
