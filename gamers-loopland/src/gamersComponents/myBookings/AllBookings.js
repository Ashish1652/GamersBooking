import React, { useEffect, useState } from 'react'

export default function AllBookings() {
    const [mymybookings, setMyBookings] = useState([]);


    const fetchMyBokings = async () => {
        try {
             const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/gSession/${userId}`);
             // const response = await fetch('https://gamersloopland.onrender.com/api/v1/gSession/${userId}');
            let responseObject = await response.json();
            setMyBookings(responseObject.data || []);
        } catch (err) {
            console.error("Error fetching mybookings", err);
        }
    }

    // Fetch mybookings when component mounts
    useEffect(() => {
        if (userId) fetchMyBokings();
    }, [userId]);
    console.log(setMyBookings);
    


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
                        {mybookings.length > 0 ? (
                            mybookings.map((sys) => (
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
                                <td colSpan="4" className="text-center">No mybookings found</td>
                            </tr>
                        )}
                    </tbody>
                </table>

        </div>
      )
}

