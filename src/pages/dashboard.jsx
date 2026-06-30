import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  const funnyLines = [
    "Petrol? That's so 2024.",
    "Your battery has more motivation than you today.",
    "Scooters don't ghost you.",
    "Save Earth. Flex Later.",
    "Every ride is a tiny rebellion against pollution.",
    "Your future grandkids approve this ride.",
    "Battery full. Regrets empty.",
    "Less smoke. More swagger.",
    "Earth says thanks.",
    "CO₂ left the chat."
  ];

  const line =
    funnyLines[Math.floor(Math.random() * funnyLines.length)];

  return (
    <div
      style={{
        padding: "40px",
        background: "#f5fff5",
        minHeight: "100vh",
      }}
    >
      <h2>YANA RIDES</h2>

      <h3>Welcome Back, Diksha 👋</h3>

      <div
        style={{
          background: "#dff5df",
          padding: "20px",
          borderRadius: "10px",
          fontWeight: "bold",
          marginBottom: "30px",
        }}
      >
        {line}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "150px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>12</h3>
          <p>Total Rides</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "150px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>18 kg</h3>
          <p>CO₂ Saved</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "150px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>240</h3>
          <p>Eco Points</p>
        </div>
      </div>

      <nav
        style={{
          display: "flex",
          gap: "25px",
          marginBottom: "25px",
          fontSize: "18px",
        }}
      >
        <Link to="book">🚖 Book Ride</Link>
        <Link to="history">📜 Ride History</Link>
        <Link to="profile">👤 Profile</Link>
      </nav>

      <hr />

      <div style={{ marginTop: "30px" }}>
        <Outlet />
      </div>
    </div>
  );
}