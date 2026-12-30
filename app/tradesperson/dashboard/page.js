
"use client";

export default function TradespersonDashboard() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px",
    }}>
      <h1>TRADNEX</h1>
      <p style={{ color: "#168BFF" }}>Work finds its way.</p>

      <h2>Tradesperson Dashboard</h2>
      <p>Welcome to your TRADNEX workspace.</p>

      <section style={{
        marginTop: "35px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>Available Jobs</h3>
        <p>New job opportunities will appear here.</p>
      </section>

      <section style={{
        marginTop: "20px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>My Responses</h3>
        <p>Jobs you've responded to will appear here.</p>
      </section>

      <section style={{
        marginTop: "20px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>My Profile</h3>
        <p>Manage your trade and business details.</p>
      </section>
    </main>
  );
}
