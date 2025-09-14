export default function FAQ() {
  const faqs = [
    { q: "What is Drops?", a: "Drops is your all-in-one merchandise portal." },
    { q: "How do I order?", a: "Browse the catalog, add items to cart, and pay securely." },
    { q: "Can departments place group orders?", a: "Yes! Departments and clubs can create shared group orders." },
    { q: "Which payments are supported?", a: "Razorpay is integrated for secure payments with retry options." },
    { q: "How do I track my order?", a: "You can track packing, shipping, and delivery in your profile." }
  ];

  return (
    <div style={{ padding: "100px 40px" }}>
      <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "20px" }}>
        Frequently Asked Questions
      </h1>
      <div style={{
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.3)",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 30px rgba(0,0,0,0.1)"
      }}>
        {faqs.map((item, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>
            <h3 style={{ fontWeight: "bold", fontSize: "20px" }}>{item.q}</h3>
            <p style={{ color: "gray", marginTop: "5px" }}>{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
