import React, { useEffect, useState } from "react";
import booking from "../../images/gamersImg/infoCard.jpg";

export default function Booking() {
  const [pcs, setPcs] = useState([]);
  const [selectedPc, setSelectedPc] = useState(null);
  const [userName, setUserName] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [message, setMessage] = useState("");


  const slots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "01:00 PM - 02:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM",
    "06:00 PM - 07:00 PM",
    "07:00 PM - 08:00 PM",
    "08:00 PM - 09:00 PM",
    "09:00 PM - 10:00 PM",
  ];

  // ✅ Fetch PCs
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/v1/admin/get-systems`)
    // fetch("https://gamersloopland.onrender.com/api/v1/admin/get-systems")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPcs(data);
        else if (Array.isArray(data.data)) setPcs(data.data);
        else setPcs([]);
      })
      .catch((err) => console.error("Error fetching PCs:", err));
  }, []);

  // ✅ Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPc) {
      setMessage("❌ Please select a PC first.");
      return;
    }

    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/v1/gSession/add-gSession`, {
    // const response = await fetch("https://gamersloopland.onrender.com/api/v1/gSession/add-gSession", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date,
        timeSlots: timeSlot,
        user: { name: userName },
        computer: { id: selectedPc.id, name: selectedPc.name },
      }),
    });

    if (response.ok) {
      const result = await response.json();
      setMessage(
        `✅ Booking Confirmed for ${result.user.name} on ${result.computer.name} at ${result.timeSlots} (${result.date})`
      );
      setUserName("");
      setSelectedPc(null);
      setTimeSlot("");
      setDate(new Date().toISOString().split("T")[0]);
    } else {
      const errorText = await response.text();
      setMessage(`❌ Booking failed: ${errorText}`);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center text-white mb-4 fw-bold">🎮 System Booking</h2>

      <form onSubmit={handleSubmit}>
        <div className="card bg-dark text-white shadow-lg border-0  ">
          <img
            src={booking}
            className="card-img"
            alt="Booking"
            style={{ height: "600px", objectFit: "cover", opacity: "0.35" }}
          />
          <div className="card-img-overlay d-flex flex-column justify-content-center align-items-center">
            <div className="bg-dark bg-opacity-75 p-4 rounded shadow-lg w-75">

              {/* ✅ Select PC */}
              <div className="mb-4 text-center">
                <h5 className="mb-3">💻 Select a PC</h5>
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  {pcs.length === 0 ? (
                    <p>Loading PCs...</p>
                  ) : (
                    pcs.map((pc) => (
                      <button
                        key={pc.id}
                        type="button"
                        className={`btn ${
                          selectedPc?.id === pc.id
                            ? "btn-primary text-white"
                            : "btn-outline-light"
                        }`}
                        onClick={() => setSelectedPc(pc)}
                      >
                        <i className="bi bi-pc-display-horizontal me-2" />
                        {pc.name}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* ✅ Name input */}
              <div className="mb-3">
                <label htmlFor="nameInput" className="form-label">👤 Your Name</label>
                <input
                  id="nameInput"
                  type="text"
                  className="form-control"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* ✅ Date input */}
              <div className="mb-3">
                <label className="form-label">📅 Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              {/* ✅ Time slot */}
              <div className="mb-3">
                <label htmlFor="slotSelect" className="form-label">⏰ Choose Time Slot</label>
                <select
                  id="slotSelect"
                  className="form-select"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  required
                >
                  <option value="">-- Select a Time Slot --</option>
                  {slots.map((slot, index) => (
                    <option key={index} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-success px-4 mt-2">
                  ✅ Book Now
                </button>
              </div>

              {message && (
                <div
                  className="alert mt-3 text-center fw-bold"
                  style={{ color: message.includes("✅") ? "lime" : "red" }}
                >
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </form>

      {(selectedPc || userName || timeSlot) && (
        <div className="card bg-dark text-white shadow mt-4 border-0 p-3">
          <h5 className="text-info">📋 Booking Preview</h5>
          <p><strong>PC:</strong> {selectedPc?.name || "Not selected"}</p>
          <p><strong>Name:</strong> {userName || "Not entered"}</p>
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Time Slot:</strong> {timeSlot || "Not selected"}</p>
        </div>
      )}
    </div>
  );
}
