import { useState } from "react";

export default function SeatLayout() {
  const [selected, setSelected] = useState([]);

  const seats = Array.from({ length: 20 }, (_, i) => i + 1);

  const toggleSeat = seat => {
    setSelected(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    );
  };

  return (
    <>
      <div className="seats">
        {seats.map(seat => (
          <button
            key={seat}
            className={selected.includes(seat) ? "seat selected" : "seat"}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </button>
        ))}
      </div>
      <p>Selected Seats: {selected.join(", ")}</p>
    </>
  );
}

