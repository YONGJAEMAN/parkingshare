import { useRouter } from "next/router";
export default function Booking() {
  const router = useRouter();
  const { id } = router.query;
  const code = id ? "PS-" + id.toUpperCase() : "";
  return (
    <main style={{ padding: 16, fontFamily: "Arial, sans-serif" }}>
      <h2>Booking Confirmed</h2>
      <p>
        Your booking code: <strong>{code}</strong>
      </p>
      <p>Show this code to the host when you arrive. (Demo)</p>
    </main>
  );
}
