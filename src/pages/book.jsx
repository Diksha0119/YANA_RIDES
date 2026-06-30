export default function Book() {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1> Book Your Ride</h1>
  
        <br />
  
        <input
          type="text"
          placeholder=" Pickup Location"
          style={{ width: "300px", padding: "10px" }}
        />
  
        <br /><br />
  
        <input
          type="text"
          placeholder=" Drop Location"
          style={{ width: "300px", padding: "10px" }}
        />
  
        <br /><br />
  
        <select style={{ width: "320px", padding: "10px" }}>
          <option>Electric Scooter</option>
          <option>Electric Bike</option>
        </select>
  
        <br /><br />
  
        <h3>Estimated Fare: ₹120</h3>
  
        <button
          onClick={() => alert(" Ride Booked Successfully!")}
        >
          Book Ride
        </button>
      </div>
    );
  }