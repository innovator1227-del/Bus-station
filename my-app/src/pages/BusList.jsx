import { buses } from "../data/busData";
import { Link } from "react-router-dom";

export default function BusList() {
  return (
    <div className="page">
      <h2>Available Buses</h2>
      {buses.map(bus => (
        <div key={bus.id} className="bus-card">
          <h3>{bus.name}</h3>
          <p>{bus.from} → {bus.to}</p>
          <p>₹{bus.price}</p>
          <Link to={`/bus/${bus.id}`}>View Seats</Link>
        </div>
      ))}
    </div>
  );
}
