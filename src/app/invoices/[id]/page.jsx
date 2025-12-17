// "use client";

// import { useEffect, useState } from "react";

// export default function InvoiceShow({ params }) {
//   const { id } = params;
//   const API_URL = process.env.NEXT_PUBLIC_API_URL;

//   const [invoice, setInvoice] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       setLoading(false);
//       return;
//     }

//     fetch(`${API_URL}/invoices/${id}`, {
//       headers: {
//         Authorization: "Bearer " + token,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.status) {
//           setInvoice(data.invoice);
//         }
//         setLoading(false);
//       });
//   }, [id]);

//   if (loading) return <div className="container mt-4">Loading...</div>;
//   if (!invoice)
//     return (
//       <div className="container mt-4 text-danger">
//         Invoice not found or unauthorized.
//       </div>
//     );

//   return (
//     <div className="container mt-4">
//       <div className="card">
//         <div className="card-header">
//           <div className="row">
//             <div className="col-md-6">Invoice #{invoice.id}</div>
//             <div className="col-md-6 text-end">
//               <a href="/invoices" className="btn btn-primary mb-3">
//                 Back
//               </a>
//             </div>
//           </div>
//         </div>

//         <div className="card-body mt-4 pb-4">
//           {/* SELLER DETAILS */}
//           <div className="row">
//             <div className="col-md-6">
//               <h4>Seller Details</h4>
//               <div>
//                 <strong>Name:</strong> {invoice.seller?.name || "N/A"}
//               </div>
//               <div>
//                 <strong>Address:</strong> {invoice.sellerItem?.address || "N/A"}
//               </div>
//               <div>
//                 <strong>City:</strong> {invoice.sellerItem?.city || "N/A"}
//               </div>
//               <div>
//                 <strong>State:</strong> {invoice.sellerItem?.state || "N/A"}
//               </div>
//               <div>
//                 <strong>Country:</strong> {invoice.sellerItem?.country || "N/A"}
//               </div>
//               <div>
//                 <strong>Contact:</strong> {invoice.sellerItem?.contact || "N/A"}
//               </div>
//             </div>

//             {/* CLIENT DETAILS */}
//             <div className="col-md-6">
//               <h4>Client Details</h4>
//               <div>
//                 <strong>Name:</strong> {invoice.client_name}
//               </div>
//               <div>
//                 <strong>Email:</strong> {invoice.client_email}
//               </div>
//               <div>
//                 <strong>Phone:</strong> {invoice.client_phone}
//               </div>
//               <div>
//                 <strong>Address:</strong> {invoice.client_address}
//               </div>
//             </div>
//           </div>

//           <hr />

//           {/* ITEMS TABLE */}
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>Item</th>
//                 <th>Qty</th>
//                 <th>Price</th>
//                 <th>Tax %</th>
//                 <th>Total</th>
//               </tr>
//             </thead>

//             <tbody>
//               {invoice.items?.map((item, i) => (
//                 <tr key={i}>
//                   <td>{item.item_name}</td>
//                   <td>{item.quantity}</td>
//                   <td>${item.price}</td>
//                   <td>{item.tax}</td>
//                   <td>${item.total}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           <h4 className="text-end">Subtotal: ${invoice.subtotal}</h4>
//           <h4 className="text-end">Tax: ${invoice.tax}</h4>
//           <h3 className="text-end">Grand Total: ${invoice.total}</h3>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function InvoiceShow({ params }) {
  const { id } = params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/invoices/${id}`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setInvoice(data.invoice);
        } else {
          setInvoice(false);
        }
      });
  }, [id]);

  if (invoice === null)
    return <div className="loading">Loading invoice...</div>;

  if (invoice === false)
    return <div className="error-box">Invoice not found or unauthorized</div>;

  return (
    <div className="invoice-container">
      <div className="header">
        <h2>Invoice #{invoice.id}</h2>
        <a href="/invoices" className="btn-back">Back</a>
      </div>

      <div className="details-section">
        <div className="box">
          <h3>Seller Details</h3>
          <p><strong>Name:</strong> {invoice.seller?.name}</p>
          <p><strong>Address:</strong> {invoice.sellerItem?.address || "N/A"}</p>
          <p><strong>City:</strong> {invoice.sellerItem?.city || "N/A"}</p>
          <p><strong>State:</strong> {invoice.sellerItem?.state || "N/A"}</p>
          <p><strong>Country:</strong> {invoice.sellerItem?.country || "N/A"}</p>
          <p><strong>Contact:</strong> {invoice.sellerItem?.contact || "N/A"}</p>
        </div>

        <div className="box">
          <h3>Client Details</h3>
          <p><strong>Name:</strong> {invoice.client_name}</p>
          <p><strong>Email:</strong> {invoice.client_email}</p>
          <p><strong>Phone:</strong> {invoice.client_phone}</p>
          <p><strong>Address:</strong> {invoice.client_address}</p>
        </div>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Tax %</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {invoice.items?.map((item, i) => (
            <tr key={i}>
              <td>{item.item_name}</td>
              <td>{item.quantity}</td>
              <td>${item.price}</td>
              <td>{item.tax}</td>
              <td>${item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="totals">
        <p>Subtotal: ${invoice.subtotal}</p>
        <p>Tax: ${invoice.tax}</p>
        <h3>Grand Total: ${invoice.total}</h3>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        .invoice-container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px #ddd;
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .btn-back {
          background: #007bff;
          color: white;
          padding: 8px 14px;
          border-radius: 5px;
          text-decoration: none;
        }
        .details-section {
          display: flex;
          justify-content: space-between;
          gap: 20px;
        }
        .box {
          flex: 1;
          padding: 15px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        .invoice-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        .invoice-table th, .invoice-table td {
          border: 1px solid #ccc;
          padding: 10px;
        }
        .invoice-table th {
          background: #f5f5f5;
        }
        .totals {
          text-align: end;
          margin-top: 20px;
        }
        .loading, .error-box {
          text-align: center;
          margin-top: 40px;
          font-size: 20px;
        }
        .error-box {
          color: red;
        }
      `}</style>
    </div>
  );
}

