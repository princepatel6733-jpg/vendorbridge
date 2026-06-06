import { useEffect, useState } from "react";

function Vendors() {
  const [vendors, setVendors] = useState([]);

  const [companyName, setCompanyName] =
    useState("");

  const [contactPerson, setContactPerson] =
    useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [gstNumber, setGstNumber] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  // Load Vendors
  const fetchVendors = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/vendors"
      );

      const data = await response.json();

      setVendors(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  // Add Vendor
  const addVendor = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/vendors",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            companyName,
            contactPerson,
            email,
            phone,
            gstNumber,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Vendor Added Successfully");

        setCompanyName("");
        setContactPerson("");
        setEmail("");
        setPhone("");
        setGstNumber("");

        setShowForm(false);

        fetchVendors();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
      }}
    >
      <h1>Vendor Management</h1>

      <button
        onClick={() =>
          setShowForm(!showForm)
        }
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

      {showForm && (
        <div
          style={{
            background: "white",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "10px",
          }}
        >
          <input
            placeholder="Company Name"
            value={companyName}
            onChange={(e) =>
              setCompanyName(
                e.target.value
              )
            }
            style={input}
          />

          <input
            placeholder="Contact Person"
            value={contactPerson}
            onChange={(e) =>
              setContactPerson(
                e.target.value
              )
            }
            style={input}
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={input}
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            style={input}
          />

          <input
            placeholder="GST Number"
            value={gstNumber}
            onChange={(e) =>
              setGstNumber(
                e.target.value
              )
            }
            style={input}
          />

          <button
            onClick={addVendor}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Save Vendor
          </button>
        </div>
      )}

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
            <th style={th}>Company</th>
            <th style={th}>Contact</th>
            <th style={th}>Email</th>
            <th style={th}>Phone</th>
            <th style={th}>GST</th>
          </tr>
        </thead>

        <tbody>
          {vendors.map((vendor) => (
            <tr key={vendor._id}>
              <td style={td}>
                {vendor.companyName}
              </td>

              <td style={td}>
                {vendor.contactPerson}
              </td>

              <td style={td}>
                {vendor.email}
              </td>

              <td style={td}>
                {vendor.phone}
              </td>

              <td style={td}>
                {vendor.gstNumber}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
};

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