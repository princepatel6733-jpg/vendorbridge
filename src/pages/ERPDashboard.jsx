import { useState } from "react";
import Vendors from "./Vendors";
import RFQ from "./RFQ";
import Comparison from "./Comparison";
import Approval from "./Approval";

function ERPDashboard({ onLogout }) {
  const [page, setPage] = useState("dashboard");

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f3f4f6",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "280px",
          background: "linear-gradient(180deg,#6d28d9,#7c3aed)",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "36px",
          }}
        >
          VendorBridge
        </h2>

        <button style={menuBtn} onClick={() => setPage("dashboard")}>
          📊 Dashboard
        </button>

        <button style={menuBtn} onClick={() => setPage("vendors")}>
          🏢 Vendors
        </button>

        <button style={menuBtn} onClick={() => setPage("rfq")}>
          📄 RFQ
        </button>

        <button style={menuBtn} onClick={() => setPage("quotation")}>
          💰 Quotations
        </button>

        <button style={menuBtn} onClick={() => setPage("approval")}>
          ✅ Approvals
        </button>

        <button style={menuBtn} onClick={() => setPage("invoice")}>
          🧾 Invoice
        </button>

        <div style={{ flex: 1 }} />

        <button
          style={logoutBtn}
          onClick={onLogout}
        >
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "30px",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "25px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ margin: 0 }}>
            VendorBridge Procurement ERP
          </h2>
        </div>

        {/* Dashboard */}
        {page === "dashboard" && (
          <>
            <h1>Dashboard Overview</h1>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(220px,1fr))",
                gap: "20px",
                marginTop: "20px",
              }}
            >
              <div style={card}>
                <h2>120</h2>
                <p>Total Vendors</p>
              </div>

              <div style={card}>
                <h2>18</h2>
                <p>Active RFQs</p>
              </div>

              <div style={card}>
                <h2>5</h2>
                <p>Pending Approvals</p>
              </div>

              <div style={card}>
                <h2>42</h2>
                <p>Invoices Generated</p>
              </div>
            </div>

            <div
              style={{
                background: "white",
                marginTop: "30px",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                color: "#111827",
              }}
            >
              <h2>Procurement Workflow</h2>

              <p>✔ Vendor Management</p>
              <p>✔ RFQ Creation</p>
              <p>✔ Quotation Comparison</p>
              <p>✔ Approval Workflow</p>
              <p>✔ Invoice Management</p>
            </div>
          </>
        )}

        {/* Vendors */}
        {page === "vendors" && <Vendors />}

        {/* RFQ */}
        {page === "rfq" && <RFQ />}

        {/* Quotations */}
        {page === "quotation" && <Comparison />}

        {/* Approval */}
        {page === "approval" && <Approval />}

        {/* Invoice */}
        {page === "invoice" && (
          <>
            <h1>Invoice Management</h1>

            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                maxWidth: "700px",
              }}
            >
              <h2>Invoice #INV-2026-001</h2>

              <p>
                <strong>Vendor:</strong> XYZ Solutions
              </p>

              <p>
                <strong>PO Number:</strong> PO-2026-001
              </p>

              <p>
                <strong>Subtotal:</strong> ₹12,000
              </p>

              <p>
                <strong>GST (18%):</strong> ₹2,160
              </p>

              <hr />

              <h2>Total: ₹14,160</h2>

              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  marginTop: "20px",
                }}
              >
                <button style={actionBtn}>
                  Download PDF
                </button>

                <button style={actionBtn}>
                  Print Invoice
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const menuBtn = {
  padding: "15px",
  marginBottom: "12px",
  border: "none",
  borderRadius: "10px",
  background: "rgba(255,255,255,0.15)",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
  textAlign: "left",
};

const logoutBtn = {
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background: "#ef4444",
  color: "white",
  fontSize: "16px",
  cursor: "pointer",
};

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  color: "#111827",
};

const actionBtn = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#6d28d9",
  color: "white",
  cursor: "pointer",
};

export default ERPDashboard;