export default function RoomGrid({ rooms }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 70px)",
        gap: 10,
        marginTop: 20,
      }}
    >
      {rooms.map((room) => (
        <div
          key={room.id}
          style={{
            height: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: room.isBooked ? "#ef4444" : "#22c55e",
            color: "white",
            borderRadius: 6,
            fontWeight: "bold",
          }}
        >
          {room.roomNumber}
        </div>
      ))}
    </div>
  );
}
