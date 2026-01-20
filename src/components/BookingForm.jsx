import { useState } from "react";

export default function BookingForm({ onBook, onReset }) {
  const [count, setCount] = useState(1);

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="number"
        min="1"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
      />
      <button onClick={() => onBook(count)} style={{ marginLeft: 10 }}>
        Book
      </button>
      <button onClick={onReset} style={{ marginLeft: 10 }}>
        Reset
      </button>
    </div>
  );
}
