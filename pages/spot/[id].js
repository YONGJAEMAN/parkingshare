import { useRouter } from "next/router";
import { useState } from "react";
const FAKE_SPOTS = {
  1: {
    id: 1,
    title: "Downtown Driveway (Queen St)",
    price: 5,
    desc: "Secure driveway, 2min to Britomart",
    lat: -36.8485,
    lng: 174.7633,
  },
  2: {
    id: 2,
    title: "Underground Spot (Victoria St)",
    price: 6,
    desc: "Covered, easy access",
    lat: -36.847,
    lng: 174.7639,
  },
};
export default function Spot() {
  const router = useRouter();
  const { id } = router.query;
  const spot = id ? FAKE_SPOTS[id] : null;
  const [start, setStart] = useState("2026-03-02T09:00");
  const [end, setEnd] = useState("2026-03-02T10:00");
  const handleBook = async () => {
    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ spotId: id, start, end }),
    });
    const j = await res.json();
    if (j.success) router.push(`/booking/${j.bookingId}`);
    else alert("Booking failed");
  };
  return (
    <main style={{ padding: 16, fontFamily: "Arial, sans-serif" }}>
      {spot ? (
        <>
          <h2>{spot.title}</h2>
          <p>{spot.desc}</p>
          <div style={{ width: "100%", height: 240, marginBottom: 12 }}>
            <iframe
              title="spot-map"
              width="100%"
              height="100%"
              frameBorder="0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${spot.lng - 0.001}%2C${spot.lat - 0.001}%2C${spot.lng + 0.001}%2C${spot.lat + 0.001}&layer=mapnik&marker=${spot.lat}%2C${spot.lng}`}
              style={{ border: 0 }}
            />
          </div>
          <p>NZ${spot.price}/hour</p>
          <label>
            Start
            <br />
            <input
              type="datetime-local"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </label>
          <br />
          <label>
            End
            <br />
            <input
              type="datetime-local"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </label>
          <br />
          <button
            onClick={handleBook}
            style={{ marginTop: 12, padding: "8px 12px" }}
          >
            Book (test)
          </button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </main>
  );
}
