import { useNavigate } from "react-router-dom";

export default function Offers() {
  const navigate = useNavigate();

  const offers = [
    { title: "New User Offer", desc: "Get 20% OFF on first booking", code: "NEW20", discount: 20 },
    { title: "Weekend Special", desc: "Flat 15% OFF on weekend trips", code: "WEEKEND15", discount: 15 },
    { title: "Festival Offer", desc: "Save up to ETB 300 on festival travel", code: "FEST300", discount: 25 },
  ];

  const handleApply = (offer) => {
    navigate("/tickets", { state: { appliedOffer: offer } });
  };

  return (
    <div style={{ padding: "100px 20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Special Offers</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        {offers.map((offer, idx) => (
          <div
            key={idx}
            style={{
              border: "2px dashed green",
              padding: "20px",
              borderRadius: "10px",
              backgroundColor: "#96a896ff",
              textAlign: "center",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onClick={() => handleApply(offer)}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3>{offer.title}</h3>
            <p>{offer.desc}</p>
            <strong>Code: {offer.code}</strong>
            <div style={{ marginTop: "10px", color: "green", fontWeight: "bold" }}>
              Click to apply
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
