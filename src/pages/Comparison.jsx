import { useEffect, useState } from "react";

function Comparison() {
  const [quotations, setQuotations] =
    useState([]);

  const [rfqs, setRfqs] = useState([]);

  const [selectedRFQ, setSelectedRFQ] =
    useState("");

  useEffect(() => {
    fetch(
      "http://localhost:5000/api/rfqs"
    )
      .then((res) => res.json())
      .then((data) => setRfqs(data));

    fetch(
      "http://localhost:5000/api/quotations"
    )
      .then((res) => res.json())
      .then((data) =>
        setQuotations(data)
      );
  }, []);

  const filteredQuotations =
    selectedRFQ === ""
      ? quotations
      : quotations.filter(
          (q) =>
            q.rfqNumber === selectedRFQ
        );

  const recommendedVendor =
    filteredQuotations.length > 0
      ? filteredQuotations.reduce(
          (best, current) =>
            current.amount <
            best.amount
              ? current
              : best
        )
      : null;

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
      }}
    >
      <h1>Quotation Comparison</h1>

      <select
        value={selectedRFQ}
        onChange={(e) =>
          setSelectedRFQ(
            e.target.value
          )
        }
        style={{
          padding: "10px",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        <option value="">
          Select RFQ
        </option>

        {rfqs.map((rfq) => (
          <option
            key={rfq._id}
            value={rfq.rfqNumber}
          >
            {rfq.rfqNumber} -{" "}
            {rfq.title}
          </option>
        ))}
      </select>

      <table
        style={{
          width: "100%",
          background: "white",
          borderCollapse:
            "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={th}>Vendor</th>
            <th style={th}>RFQ</th>
            <th style={th}>Price</th>
            <th style={th}>
              Delivery
            </th>
            <th style={th}>
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredQuotations.map(
            (q) => (
              <tr
                key={q._id}
                style={{
                  background:
                    recommendedVendor &&
                    q._id ===
                      recommendedVendor._id
                      ? "#dcfce7"
                      : "white",
                }}
              >
                <td style={td}>
                  {q.vendorName}
                </td>

                <td style={td}>
                  {q.rfqNumber}
                </td>

                <td style={td}>
                  ₹{q.amount}
                </td>

                <td style={td}>
                  {
                    q.deliveryDays
                  }{" "}
                  Days
                </td>

                <td style={td}>
                  {q.status}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      {recommendedVendor && (
        <div
          style={{
            marginTop: "30px",
            background:
              "#dcfce7",
            padding: "20px",
            borderRadius:
              "10px",
          }}
        >
          <h2>
            🏆 Recommended Vendor
          </h2>

          <h3>
            {
              recommendedVendor.vendorName
            }
          </h3>

          <p>
            Lowest Price:
            ₹
            {
              recommendedVendor.amount
            }
          </p>

          <p>
            Delivery:
            {
              recommendedVendor.deliveryDays
            }{" "}
            Days
          </p>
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

export default Comparison;