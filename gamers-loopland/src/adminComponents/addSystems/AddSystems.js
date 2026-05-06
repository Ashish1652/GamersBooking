import React, { useEffect, useState } from 'react';
import AdminNavbar from '../navbar/AdminNavbar';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { LoginContext } from '../../context/LoginContext'

export default function AddSystems() {
    let navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm();

    const [systems, setSystems] = useState([]);
    let [isProductDeleted, setIsProductDeleted] = useState(false)

    // Fetch all systems from Spring backend
    const fetchSystems = async () => {
        try {
            let response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/admin/get-systems`);
            let responseObject = await response.json();
            setSystems(responseObject.data || []);
        } catch (err) {
            console.error("Error fetching systems", err);
        }
    };

 

    const deleteProduct = async (productId) => {
    try {
        let response = await fetch(
            `${process.env.REACT_APP_API_URL}/api/v1/admin/${productId}`,
            { method: "DELETE" }
        );

        if (response.ok) {
            // Only parse JSON if there's a body
            let text = await response.text();
            if (text) {
                let responseObject = JSON.parse(text);
                console.log(responseObject);
            }

            alert("System deleted successfully!");
            setIsProductDeleted(prev => !prev);
        } else {
            const errorText = await response.text();
            alert("Delete failed: " + errorText);
        }
    } catch (err) {
        console.error("Error deleting:", err);
        alert("Server not responding");
    }
};

    // Fetch systems when component mounts
    useEffect(() => {
        fetchSystems();
    }, [isProductDeleted]);

    // Add new system
    const addSystem = async (data) => {
        try {
            const requestBody = {
                name: data.name,
                status: data.status
            };
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/admin/add-system`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(requestBody)
            });

            if (response.ok) {
                const result = await response.json();
                console.log("Success", result);
                alert("System added successfully!");
                reset();
                fetchSystems(); // Refresh table
            } else {
                const errorData = await response.json();
                if (errorData.message && errorData.message.toLowerCase().includes("name")) {
                    alert("This System already exists");
                } else {
                    alert(errorData.message || "Something went wrong!");
                }
                console.log("Failed: ", response.status, errorData);
            }

        } catch (error) {
            console.error("Error", error);
            alert("Server not responding");
        }
    };

    return (
        <div>
            <h1 className='text-center text-white mt-3'>Add Systems</h1>
            <form onSubmit={handleSubmit(addSystem)}>
                <div className='container w-75 mt-5'>
                    <div className='row'>
                        <div className='col d-flex'>
                            <div className="input-group w-50 me-5">
                                <span className="input-group-text text-white bg-black border-secondary">Name</span>
                                <input
                                    type="text"
                                    className="form-control text-white bg-black border-secondary"
                                    placeholder="Enter name"
                                    {...register("name", { required: true })}
                                />
                            </div>

                            <div className="input-group w-50 me-5">
                                <label className="input-group-text text-white bg-black border-secondary">Status</label>
                                <select
                                    className="form-select text-white bg-black border-secondary"
                                    {...register("status", { required: true })}
                                >
                                    <option value="Available">Available</option>
                                    <option value="InUse">In Use</option>
                                    <option value="Reserved">Reserved</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="btn border-secondary text-white bg-black px-4"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            {/* Systems Table */}
            <table className="table table-dark mt-5">
                <thead>
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">System</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {systems.length > 0 ? (
                        systems.map((sys) => (
                            <tr key={sys.id}>
                                <td>{sys.id}</td>
                                <td>{sys.name}</td>
                                <td>{sys.status}</td>
                                <td>
                                    <button onClick={() => { deleteProduct(sys.id) }} className="btn btn-sm btn-danger">Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">No systems found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
