export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { spotId, start, end } = req.body;
  // simple demo: create fake booking id
  const bookingId = Math.random().toString(36).slice(2, 9);
  // In real app: create DB record, create Stripe PaymentIntent, etc.
  res.status(200).json({ success: true, bookingId });
}
