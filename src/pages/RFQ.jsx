import { useEffect, useState } from "react";

function RFQ() {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [deadline, setDeadline] =
    useState("");

  const [vendorName, setVendorName] =
    useState("");

  const [vendors, setVendors] =
    useState([]);

  const [rfqs, setRfqs] =
    useState([]);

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

  // Load RFQs
  const fetchRFQs = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/rfqs"
      );

      const data = await response.json();

      setRfqs(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVendors();
    fetchRFQs();
  }, []);

  const createRFQ = async () => {
    try {
      const rfqNumber =
        "RFQ" + Date.now();

      const response = await fetch(
        "http://localhost:5000/api/rfqs",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            rfqNumber,
            title,
            description,
            vendorName,
            quantity,
            budget,
            deadline,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("RFQ Created Successfully");

        setTitle("");
        setDescription("");
        setQuantity("");
        setBudget("");
        setDeadline("");
        setVendorName("");

        fetchRFQs();
      }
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
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          style={inputStyle}
        />

        <textarea
          placeholder="Product / Service Details"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          style={{
            ...inputStyle,
            height: "100px",
          }}
        />

        <input
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          placeholder="Budget"
          value={budget}
          onChange={(e) =>
            setBudget(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <input
          type="date"
          value={deadline}
          onChange={(e) =>
            setDeadline(
              e.target.value
            )
          }
          style={inputStyle}
        />

        <select
          value={vendorName}
          onChange={(e) =>
            setVendorName(
              e.target.value
            )
          }
          style={inputStyle}
        >
          <option value="">
            Select Vendor
          </option>

          {vendors.map((vendor) => (
            <option
              key={vendor._id}
              value={
                vendor.companyName
              }
            >
              {vendor.companyName}
            </option>
          ))}
        </select>

        <button
          onClick={createRFQ}
          style={btn}
        >
          Create RFQ
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
        }}
      >
        <h2>RFQ List</h2>

        <table
          style={{
            width: "100%",
            background: "white",
            borderCollapse:
              "collapse",
            marginTop: "15px",
          }}
        >
          <thead>
            <tr>
              <th style={th}>
                RFQ No
              </th>
              <th style={th}>
                Title
              </th>
              <th style={th}>
                Vendor
              </th>
              <th style={th}>
                Budget
              </th>
              <th style={th}>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {rfqs.map((rfq) => (
              <tr key={rfq._id}>
                <td style={td}>
                  {
                    rfq.rfqNumber
                  }
                </td>

                <td style={td}>
                  {rfq.title}
                </td>

                <td style={td}>
                  {
                    rfq.vendorName
                  }
                </td>

                <td style={td}>
                  ₹{rfq.budget}
                </td>

                <td style={td}>
                  {rfq.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

export default RFQ;