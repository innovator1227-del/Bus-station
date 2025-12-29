
import bus2 from "../assets/bus2.png";
import bus6 from "../assets/bus6.png";

export default function Search() {
  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bus6})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "90%",
          maxWidth: "420px",
          textAlign: "center",
        }}
      >
        <h2>Search Bus Tickets</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            margin: "20px 0",
          }}
        >
          <img src={bus6} alt="From" width="50" />
          <img src={bus2} alt="Bus" width="50" />
          <img src={bus6} alt="To" width="50" />
        </div>

        <input style={inputStyle} placeholder="From" />
        <input style={inputStyle} placeholder="To" />
        <input style={inputStyle} type="date" />

        <button style={searchBtnStyle}>Search Buses</button>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
};

const searchBtnStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
