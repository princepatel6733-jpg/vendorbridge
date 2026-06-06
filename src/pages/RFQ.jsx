function RFQ() {
  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        
      }}
    >
      <h1>Create RFQ</h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          marginTop: "20px",
          maxWidth: "700px",
        }}
      >
        <input
          placeholder="RFQ Title"
          style={inputStyle}
        />

        <textarea
          placeholder="Product / Service Details"
          style={{
            ...inputStyle,
            height: "100px",
          }}
        />

        <input
          placeholder="Quantity"
          style={inputStyle}
        />

        <input
          type="date"
          style={inputStyle}
        />

        <select style={inputStyle}>
          <option>Select Vendor</option>
          <option>ABC Industries</option>
          <option>XYZ Solutions</option>
          <option>Tech Supplies</option>
        </select>

        <button style={btn}>
          Create RFQ
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
};

const btn = {
  background: "#6d28d9",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default RFQ;