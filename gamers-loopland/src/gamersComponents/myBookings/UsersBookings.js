import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { LoginContext } from '../../context/LoginContext'

export default function UsersBookings() {
  let [products, setProducts] = useState(null)
  let { userId } = useContext(LoginContext)

  // const {userId} = useParams();
  console.log("UserId from URL:", userId);
  let [isProductDeleted, setIsProductDeleted] = useState(false)
  const fetchAllProducts = async () => {
    setIsProductDeleted(false)
    let response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/gSession/userBookings/${userId}`, { method: "get" })
    // let response = await fetch('https://gamersloopland.onrender.com/api/v1/gSession/userBookings/${userId}', { method: "get" })
    let responseObject = await response.json()
    setProducts(responseObject.data)
  }


  useEffect(() => { fetchAllProducts() }, [])
  return (
    <div>
      <h5 className="fs-1 mb-4 text-center text-white">Bookings</h5>
      <table className="table table-dark mt-5 mx-auto ">
        <thead>
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Name</th>
            <th scope="col">System</th>
            <th scope="col">Date</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {products && products.map(data => (
            <tr key={data.id}>
              <td>{data.id}</td>
              <td>{data.user.name}</td>
              <td>{data.computer.name}</td>
              <td>{data.date}</td>
              <td>{data.timeSlots}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}
