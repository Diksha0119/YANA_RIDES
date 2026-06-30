export default function Profile() {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial" }}>
        <h1> Profile</h1>
  
        <h2>Diksha</h2>
  
        <p> Eco Rider</p>
  
        <hr />
  
        <h3>Total Rides: 12</h3>
  
        <h3>Eco Points: 240 </h3>
  
        <h3>Carbon Saved: 18 kg CO₂</h3>
  
        <br />
  
        <button
          onClick={() => alert("Logged Out")}
        >
          Logout
        </button>
      </div>
    );
  }