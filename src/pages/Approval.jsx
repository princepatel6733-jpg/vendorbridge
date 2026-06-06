import { useEffect, useState } from "react";

function Approval() {
  const [quotations, setQuotations] = useState([]);

  const fetchQuotations = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/quotations"
      );

      const data = await response.json();

      setQuotations(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, []);

  const generateInvoice = async (
    quotation
  ) => {
    try {
      await fetch(
        "http://localhost:5000/api/invoices",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            invoiceNumber:
              "INV" + Date.now(),

            rfqNumber:
              quotation.rfqNumber,

            quotationNumber:
              quotation.quotationNumber,

            vendorName:
              quotation.vendorName,

            amount:
              quotation.amount,

            dueDate: new Date(
              Date.now() +
                30 *
                  24 *
                  60 *
                  60 *
                  1000
            ),

            remarks:
              "Generated from approved quotation",
          }),
        }
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleApproval = async (
    quotation,
    decision
  ) => {
    try {
      await fetch(
        "http://localhost:5000/api/approvals",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            rfqNumber:
              quotation.rfqNumber,

            quotationId:
              quotation.quotationNumber,

            vendorName:
              quotation.vendorName,

            amount:
              quotation.amount,

            decision,

            approvedBy: "Admin",

            remarks:
              decision === "Approved"
                ? "Quotation Approved"
                : "Quotation Rejected",
          }),
        }
      );

      await fetch(
        `http://localhost:5000/api/quotations/${quotation._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            status: decision,
          }),
        }
      );

      if (
        decision === "Approved"
      ) {
        await generateInvoice(
          quotation
        );
      }

      alert(
        `Quotation ${decision}`
      );

      fetchQuotations();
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
      <h1>Approval Workflow</h1>

      {quotations.map(
        (quotation) => (
          <div
            key={quotation._id}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              marginTop: "20px",
            }}
          >
            <h2>
              {
                quotation.quotationNumber
              }
            </h2>

            <p>
              RFQ:
              <b>
                {" "}
                {
                  quotation.rfqNumber
                }
              </b>
            </p>

            <p>
              Vendor:
              <b>
                {" "}
                {
                  quotation.vendorName
                }
              </b>
            </p>

            <p>
              Amount:
              <b>
                {" "}
                ₹
                {
                  quotation.amount
                }
              </b>
            </p>

            <p>
              Delivery:
              <b>
                {" "}
                {
                  quotation.deliveryDays
                }{" "}
                Days
              </b>
            </p>

            <p>
              Status:
              <b>
                {" "}
                {
                  quotation.status
                }
              </b>
            </p>

            {quotation.status ===
              "Pending" && (
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  marginTop: "20px",
                }}
              >
                <button
                  onClick={() =>
                    handleApproval(
                      quotation,
                      "Approved"
                    )
                  }
                  style={{
                    background:
                      "#16a34a",
                    color: "white",
                    border: "none",
                    padding:
                      "12px 20px",
                    borderRadius:
                      "5px",
                    cursor:
                      "pointer",
                  }}
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    handleApproval(
                      quotation,
                      "Rejected"
                    )
                  }
                  style={{
                    background:
                      "#dc2626",
                    color: "white",
                    border: "none",
                    padding:
                      "12px 20px",
                    borderRadius:
                      "5px",
                    cursor:
                      "pointer",
                  }}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}

export default Approval;