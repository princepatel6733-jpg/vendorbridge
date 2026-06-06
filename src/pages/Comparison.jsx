function Comparison() {
  const quotations = [
    {
      vendor: "ABC Industries",
      price: 15000,
      delivery: "7 Days",
      rating: 4.2,
    },
    {
      vendor: "XYZ Solutions",
      price: 12000,
      delivery: "5 Days",
      rating: 4.8,
    },
    {
      vendor: "Tech Supplies",
      price: 13500,
      delivery: "6 Days",
      rating: 4.5,
    },
  ];

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
       
      }}
    >
      <h1>Quotation Comparison</h1>

      <table
        style={{
          width: "100%",
          background: "white",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={th}>Vendor</th>
            <th style={th}>Price</th>
            <th style={th}>Delivery</th>
            <th style={th}>Rating</th>
          </tr>
        </thead>

        <tbody>
          {quotations.map((q, index) => (
            <tr
              key={index}
              style={{
                background:
                  q.price === 12000 ? "#dcfce7" : "white",
              }}
            >
              <td style={td}>{q.vendor}</td>
              <td style={td}>₹{q.price}</td>
              <td style={td}>{q.delivery}</td>
              <td style={td}>{q.rating} ⭐</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div
        style={{
          marginTop: "30px",
          background: "#dcfce7",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>🏆 Recommended Vendor</h2>

        <h3>XYZ Solutions</h3>

        <p>✔ Lowest Price</p>
        <p>✔ Fastest Delivery</p>
        <p>✔ Highest Rating</p>
      </div>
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