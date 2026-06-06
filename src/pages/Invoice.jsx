import { useEffect, useState } from "react";

function Invoice() {
  const [invoices, setInvoices] = useState([]);

  const fetchInvoices = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/invoices"
      );

      const data = await response.json();

      setInvoices(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const markAsPaid = async (invoice) => {
    try {
      await fetch(
        `http://localhost:5000/api/invoices/${invoice._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            paymentStatus: "Paid",
          }),
        }
      );

      alert("Invoice Marked as Paid");

      fetchInvoices();
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
      }}
    >
      <h1>Invoice Management</h1>

      <table
        style={{
          width: "100%",
          background: "white",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th style={th}>Invoice No</th>
            <th style={th}>RFQ No</th>
            <th style={th}>Quotation No</th>
            <th style={th}>Vendor</th>
            <th style={th}>Amount</th>
            <th style={th}>Due Date</th>
            <th style={th}>Status</th>
            <th style={th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice._id}>
              <td style={td}>
                {invoice.invoiceNumber}
              </td>

              <td style={td}>
                {invoice.rfqNumber}
              </td>

              <td style={td}>
                {invoice.quotationNumber}
              </td>

              <td style={td}>
                {invoice.vendorName}
              </td>

              <td style={td}>
                ₹{invoice.amount}
              </td>

              <td style={td}>
                {new Date(
                  invoice.dueDate
                ).toLocaleDateString()}
              </td>

              <td style={td}>
                <span
                  style={{
                    color:
                      invoice.paymentStatus ===
                      "Paid"
                        ? "green"
                        : invoice.paymentStatus ===
                          "Overdue"
                        ? "red"
                        : "orange",
                    fontWeight: "bold",
                  }}
                >
                  {invoice.paymentStatus}
                </span>
              </td>

              <td style={td}>
                {invoice.paymentStatus !==
                  "Paid" && (
                  <button
                    onClick={() =>
                      markAsPaid(invoice)
                    }
                    style={{
                      background:
                        "#16a34a",
                      color: "white",
                      border: "none",
                      padding:
                        "8px 12px",
                      borderRadius:
                        "5px",
                      cursor:
                        "pointer",
                    }}
                  >
                    Mark Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {invoices.length === 0 && (
        <div
          style={{
            marginTop: "20px",
            background: "white",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          No Invoices Found
        </div>
      )}
    </div>
  );
}

const th = {
  border: "1px solid #ddd",
  padding: "12px",
  background: "#6d28d9",
  color: "white",
};

const td = {
  border: "1px solid #ddd",
  padding: "12px",
};

export default Invoice;