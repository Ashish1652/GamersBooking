import React from 'react';
import ReactDOM from 'react-dom/client';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './gamersComponents/Home.js';
import PageNotFound from './adminComponents/PageNotFound.js';
import Register from './gamersComponents/Register.js';
import LoginProvider from './context/LoginContext.js';
import HomeDashboard from './gamersComponents/HomeDashboard.js';
import Login from './gamersComponents/Login.js';
import './css/styles.css'
import SignIn from './gamersComponents/SignIn.js';
import Booking from './gamersComponents/bookingPage/Booking.js';
import AdminDashboard from './adminComponents/dashboard/AdminDashboard.js';
import Admins from './adminComponents/dashboard/Admins.js';
import AddSystems from './adminComponents/addSystems/AddSystems.js';
import About from './gamersComponents/aboutPage/About.js';
import AllBookings from './adminComponents/showBookings/AllBookings.js';
import Games from './gamersComponents/gamesCollectionPage/Games.js';
import UsersBookings from './gamersComponents/myBookings/UsersBookings.js';
import GamingEvents from './gamersComponents/eventsPage/GamingEvents.js';
const routes = createBrowserRouter([
  {
    path: '/',
    element: <Home />, 
    errorElement: <PageNotFound />,
    children: [
      { index: true, element: <HomeDashboard /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'signIn', element: <SignIn /> },
      { path: "logIn", element:<Login/>},
      { path: "booking", element:<Booking/>},
      { path: "userBookings", element:<UsersBookings/>},
      { path: "games", element:<Games/>},
      { path: "about", element:<About/> },
      { path : "events", element:<GamingEvents/>}

    ]
  },
  
  {
    path:'/dashboard',
    element: <Admins/>,
    errorElement : <PageNotFound/>,
    children :  [
      {  element:<AdminDashboard/>},
      { path:"addSystems", element: <AddSystems/>},
      { path:"allBookings", element: <AllBookings/>}
    ]
  }
]);



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <LoginProvider>
    <RouterProvider router={routes} > </RouterProvider>
  </LoginProvider>
);

