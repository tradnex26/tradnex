export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px 20px",
      textAlign: "center"
    }}>
      <h1 style={{
        fontSize: "52px",
        fontWeight: "900",
        letterSpacing: "3px",
        color: "#168BFF"
      }}>
        TRADNEX
      </h1>

      <p style={{fontSize: "22px"}}>
        Work finds its way.
      </p>

      <h2>Scotland's Trades Marketplace</h2>

      <p>
        Find trusted tradespeople or discover your next job.
      </p>

      <div style={{marginTop: "40px"}}>
        <a href="/signup?type=customer" style={{
          background: "#168BFF",
          color: "white",
          padding: "16px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          margin: "10px",
          display: "inline-block"
        }}>
          Find a Tradesperson
        </a>

        <a href="/signup?type=tradesperson" style={{
          background: "#17243A",
          color: "white",
          padding: "16px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          margin: "10px",
          display: "inline-block"
        }}>
          Find Work
        </a>
      </div>
    </main>
  );
}
