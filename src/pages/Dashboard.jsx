function Dashboard() {
  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        
      }}
    >
      <h1>VendorBridge Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={cardStyle}>
          <h2>120</h2>
          <p>Vendors</p>
        </div>

        <div style={cardStyle}>
          <h2>18</h2>
          <p>RFQs</p>
        </div>

        <div style={cardStyle}>
          <h2>5</h2>
          <p>Pending Approvals</p>
        </div>

        <div style={cardStyle}>
          <h2>42</h2>
          <p>Invoices</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;