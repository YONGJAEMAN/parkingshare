import { useState } from "react";
export default function Host() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <div>
      <header className="header">
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className="brand">ParkingShare</div>
          <nav className="nav small">
            <a href="/">Home</a>
            <a href="/search">Search</a>
          </nav>
        </div>
      </header>

      <div className="container">
        <section className="card">
          <h2 style={{ marginTop: 0 }}>
            List your parking spot (Auckland CBD)
          </h2>
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="small">Full name</label>
                <input className="input" required />
              </div>
              <div className="form-row">
                <label className="small">Email</label>
                <input className="input" type="email" required />
              </div>
              <div className="form-row">
                <label className="small">Address</label>
                <input className="input" required />
              </div>
              <div className="form-row">
                <label className="small">Price per hour (NZ$)</label>
                <input className="input" required />
              </div>
              <div className="form-row">
                <label className="small">Availability notes</label>
                <input className="input" />
              </div>
              <div>
                <button className="button" type="submit">
                  Submit listing
                </button>
              </div>
            </form>
          ) : (
            <p className="small">
              Thanks — submission received. We will contact you:
              pilot@parkingshare.example
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
