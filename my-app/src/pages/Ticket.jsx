import { useNavigate, useLocation } from "react-router-dom";


const allTickets = [
  {
    id: 1,
    route: "Addis Ababa → Bahirdar",
    bus: "Limalimo bus",
    price: "ETB 1200",
    time: "08:00 AM",
  },
  {
    id: 2,
    route: "Addis Ababa → Hawassa",
    bus: "Star bus",
    price: "ETB 900",
    time: "10:30 AM",
  },
  {
    id: 3,
    route: "Bahirdar → Gondar",
    bus: "Buna bus",
    price: "ETB 600",
    time: "02:00 PM",
  },
  {
    id: 4,
    route: "Adama → Jimma",
    bus: "Oromia bus",
    price: "ETB 1100",
    time: "06:00 PM",
  },
   {
    id: 5,
    route: "Bahirdae → Fnoteselam ",
    bus: "Amhara bus",
    price: "ETB 100",
    time: "02:00 PM",
  },
   {
    id: 6,
    route: "Bhirdar→ Debretabor",
    bus: "Tewodros bus",
    price: "ETB 600",
    time: "08:00 PM",
  },
   {
    id: 7,
    route: "Addis Ababa → mekele",
    bus: "Hiwat bus",
    price: "ETB 3100",
    time: "11:00 PM",
  },
   {
    id: 8,
    route: "Gonder → Dessie",
    bus: "Addis bus",
    price: "ETB 2100",
    time: "01:00 PM",
  },
   {
    id: 9,
    route: "Ambesame → Bahirdar",
    bus: "Taxi.NO 25478",
    price: "ETB 100",
    time: "02:00 PM",
  },
   {
    id: 10,
    route: "Fnoteselam → Markos",
    bus: "Damot bus",
    price: "ETB 200",
    time: "07:00 PM",
  },
];

export default function Tickets() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedCategory = null, appliedOffer = null } = location.state || {};


  const tickets = selectedCategory
    ? allTickets.filter(ticket => ticket.category === selectedCategory)
    : allTickets;


  const applyDiscount = (price) => {
    if (!appliedOffer) return price;
    return Math.round(price * (1 - appliedOffer.discount / 100));
  };

  return (
    <div style={{ padding: "100px 20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        {selectedCategory ? `${selectedCategory} Buses` : "Available Tickets"}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            style={{
              border: "1px solid #971f1fff",
              borderRadius: "10px",
              padding: "20px",
              backgroundColor: "hsla(137, 15%, 91%, 1.00)",
            }}
          >
            <h3>{ticket.route}</h3>
            <p>Bus:</p>
            <p>Departure: {ticket.time}</p>
            <p>
              Price: <strong>ETB {applyDiscount(ticket.price)}</strong>
              {appliedOffer && <span style={{ color: "green", marginLeft: "5px" }}>({appliedOffer.code} applied)</span>}
            </p>

            <button
              onClick={() => navigate("/login")}
              style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Buy Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
