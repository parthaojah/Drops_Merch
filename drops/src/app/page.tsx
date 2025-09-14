// Navbar Component
function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      backdropFilter: "blur(10px)",
      background: "rgba(255,255,255,0.2)",
      borderRadius: "12px",
      position: "fixed",
      top: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "80%",
      boxShadow: "0 4px 30px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ fontWeight: "bold", fontSize: "24px" }}>Drops</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <a href="/" style={{ textDecoration: "none", color: "black" }}>Home</a>
        <a href="/faq" style={{ textDecoration: "none", color: "black" }}>FAQ</a>
        <a href="/catalog" style={{ textDecoration: "none", color: "black" }}>Catalog</a>
      </div>
    </nav>
  );
}

// Home Page
export default function Home() {
  return (
    <>
      <Navbar />
      <div style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}>
        <h1 style={{ fontSize: "50px", fontWeight: "bold" }}>
          Welcome to <span style={{ color: "blue" }}>Drops</span>
        </h1>
        <p style={{ marginTop: "20px", fontSize: "18px", color: "gray" }}>
          Your all-in-one merchandise portal 🚀
        </p>
      </div>
    </>
  );
}
