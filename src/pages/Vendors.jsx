function Vendors() {
  const vendors = [
    {
      id: 1,
      company: "ABC Industries",
      contact: "Raj Patel",
      gst: "24ABCDE1234F1Z5",
    },
    {
      id: 2,
      company: "XYZ Solutions",
      contact: "Amit Shah",
      gst: "24XYZAB1234F1Z5",
    },
    {
      id: 3,
      company: "Tech Supplies",
      contact: "Nikita Patel",
      gst: "24TECH1234F1Z5",
    },
  ];

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        
      }}
    >
      <h1>Vendor Management</h1>

      <button
        style={{
          padding: "10px 20px",
          background: "#6d28d9",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginTop: "15px",
        }}
      >
        + Add Vendor
      </button>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          background: "white",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th style={th}>ID</th>
            <th style={th}>Company</th>
            <th style={th}>Contact Person</th>
            <th style={th}>GST Number</th>
          </tr>
        </thead>

        <tbody>
          {vendors.map((vendor) => (
            <tr key={vendor.id}>
              <td style={td}>{vendor.id}</td>
              <td style={td}>{vendor.company}</td>
              <td style={td}>{vendor.contact}</td>
              <td style={td}>{vendor.gst}</td>
            </tr>
          ))}
        </tbody>
      </table>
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

export default Vendors;