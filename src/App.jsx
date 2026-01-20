import { useState } from "react";
import { generateRooms, findBestRooms } from "./utils/bookingLogic.js";
import RoomGrid from "./components/RoomGrid.jsx";
import BookingForm from "./components/BookingForm.jsx";

export default function App() {
  const [rooms, setRooms] = useState(generateRooms());

  const handleBook = (count) => {
    const ids = findBestRooms(rooms, count);
    if (!ids) {
      alert("Not enough rooms available");
      return;
    }

    setRooms(
      rooms.map((room) =>
        ids.includes(room.id)
          ? { ...room, isBooked: true }
          : room
      )
    );
  };

  const handleReset = () => {
    setRooms(generateRooms());
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🏨 Hotel Booking</h1>
      <BookingForm onBook={handleBook} onReset={handleReset} />
      <RoomGrid rooms={rooms} />
    </div>
  );
}
