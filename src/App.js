import React, { useState } from "react";

function App() {
  const [tickets, setTickets] = useState([
    { id: 1, name: "Seat 1", booked: false },
    { id: 2, name: "Seat 2", booked: false },
    { id: 3, name: "Seat 3", booked: false },
    { id: 4, name: "Seat 4", booked: false }
  ]);

  const [userName, setUserName] = useState("");

  const bookTicket = (id) => {
    if (!userName) {
      alert("Enter your name");
      return;
    }

    const updatedTickets = tickets.map((ticket) =>
      ticket.id === id
        ? { ...ticket, booked: true, user: userName }
        : ticket
    );

    setTickets(updatedTickets);
    setUserName("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎟️ Ticket Booking System</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      <div style={{ marginTop: "20px" }}>
        {tickets.map((ticket) => (
          <div key={ticket.id} style={{ margin: "10px" }}>
            <span>{ticket.name}</span>

            {ticket.booked ? (
              <span style={{ color: "green", marginLeft: "10px" }}>
                Booked by {ticket.user}
              </span>
            ) : (
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => bookTicket(ticket.id)}
              >
                Book
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
