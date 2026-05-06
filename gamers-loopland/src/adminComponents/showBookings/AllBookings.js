import React, { useEffect, useState } from 'react'

export default function AllBookings() {
        const [bookings, setBookings] = useState([]);




    const fetchBookings = async () => {
            try {
                let response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/gSession/get-gSession`);
                let responseObject = await response.json();
                setBookings(responseObject.data || []);
            } catch (err) {
                console.error("Error fetching bookings", err);
            }
        }
    
        // Fetch bookings when component mounts
        useEffect(() => {
            fetchBookings();
        }, []);
    console.log(setBookings);
    

  return (

   

    <div>
          <table className="table table-dark mt-5">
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
                    {bookings.length > 0 ? (
                        bookings.map((sys) => (
                            <tr key={sys.id}>
                                <td>{sys.id}</td>
                                <td>{sys.user.name}</td>
                                <td>{sys.computer.name}</td>

                                <td>{sys.date}</td>
                                <td>{sys.timeSlots}</td>
                                {/* <td>
                                    <button className="btn btn-sm btn-danger">Delete</button>
                                </td> */}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">No bookings found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        
    </div>
  )
}
