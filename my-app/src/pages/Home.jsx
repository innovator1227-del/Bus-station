import { useNavigate } from "react-router-dom";

// images from src/assets
import bg1 from "../assets/bg1.jpg";
import bus from "../assets/bus.png";
export default function Home() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bus})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "40px",
          borderRadius: "10px",
          color: "white",
          textAlign: "center",
          width: "100%",
          maxWidth: "800px",
          height:"auto",
        }}
      >
        <h1> <style>
          backgroundColor:blue;
          color:red;
        </style>
          Ethiopian Online bus ticketing system 
          </h1>
        <p>Fast • Secure • Reliable</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            margin: "30px 0",
            flexWrap: "wrap",
          }}
        >
          <div>
            <img src={bg1} alt="Bus" width="80" />
            <p>Luxury Buses</p>
          </div>

          <div>
            <img src={bus} alt="Station" width="80" />
            <p>Major Stations</p>
          </div>
        </div>

        <div>
          <button
            onClick={() => navigate("/login")}
            style={btnStyle}
          >
            Find Ticket
          </button>

          <button
            onClick={() => navigate("/offers")}
            style={btnStyle}
          >
            Get Offer
          </button>
        </div>
      </div>
    </section>
  );
}

const btnStyle = {
  margin: "10px",
  padding: "12px 22px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};
