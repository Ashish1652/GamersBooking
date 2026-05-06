import React from 'react'
import AdminNavbar from '../navbar/AdminNavbar'
import { Outlet } from 'react-router-dom'

export default function Admins({ children }) {
    return (
       
          



             <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "250px" }}>
        <AdminNavbar />
       
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px", backgroundColor: "black" }}>
         <Outlet/>
        {children}
      </div>
    </div>
       
    )
}
