import { useParams } from "react-router-dom";
import SeatLayout from "../component/SeatLayout";

export default function BusDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h2>Bus Details (ID: {id})</h2>
      <SeatLayout />
      <button className="book">Confirm Booking</button>
    </div>
  );
}
