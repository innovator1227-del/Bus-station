import { useNavigate } from "react-router-dom";

export default function Category() {
  const navigate = useNavigate();

  const categories = [
    { name: "Luxury AC", desc: "Comfortable AC buses with premium seats" },
    { name: "Semi Luxury", desc: "Affordable comfort for long journeys" },
    { name: "Standard", desc: "Budget-friendly buses" },
    { name: "limalimo", desc: "Overnigh sleeper buses" },
    { name: "buna bus", desc: "Overnight sleeper buses" },
    { name: "Tewodros bus", desc: "Overnight sleeper buses" },
    { name: "Oromia bus", desc: "Overnight sleeper buses" },
    { name: "Amhara bus", desc: "Overnight sleeper buses" },
    { name: "Gonder bus", desc: "Overnight sleeper buses" },
    { name: "Sleeper", desc: "Overnight sleeper buses" },
    { name: "Sleeper", desc: "Overnight sleeper buses" },
    { name: "Sleeper", desc: "Overnight sleeper buses" },
  ];

  const handleClick = (category) => {
    navigate("/tickets", { state: { selectedCategory: category } });
  };

  return (
    <div style={{ padding: "100px 20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Bus Categories</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        {categories.map((cat, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "10px",
              backgroundColor: "#fff",
              textAlign: "center",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onClick={() => handleClick(cat.name)}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3>{cat.name}</h3>
            <p>{cat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
