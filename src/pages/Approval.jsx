function Approval() {
  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        
      }}
    >
      <h1>Approval Workflow</h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          marginTop: "20px",
          maxWidth: "800px",
        }}
      >
        <h2>RFQ #RFQ-2026-001</h2>

        <p>
          Vendor: <b>XYZ Solutions</b>
        </p>

        <p>
          Amount: <b>₹12,000</b>
        </p>

        <p>
          Status:
          <span
            style={{
              color: "orange",
              marginLeft: "10px",
              fontWeight: "bold",
            }}
          >
            Pending Approval
          </span>
        </p>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <button
            style={{
              background: "#16a34a",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "5px",
            }}
          >
            Approve
          </button>

          <button
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "5px",
            }}
          >
            Reject
          </button>
        </div>

        <div
          style={{
            marginTop: "30px",
            padding: "15px",
            background: "#f8fafc",
            borderRadius: "10px",
          }}
        >
          <h3>Approval Timeline</h3>

          <p>✅ RFQ Created</p>
          <p>✅ Quotations Submitted</p>
          <p>⏳ Awaiting Manager Approval</p>
        </div>
      </div>
    </div>
  );
}

export default Approval;