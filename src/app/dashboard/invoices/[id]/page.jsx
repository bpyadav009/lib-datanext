"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Api from "@/api/AxiosInterceptors";
import { invoiceApi } from "@/utils/api";

export default function InvoiceShow() {
  const { id } = useParams();
  const router = useRouter();

  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState(false);

  /* ---------------------------------------------
     LOAD INVOICE
  --------------------------------------------- */
  useEffect(() => {
    const loadInvoice = async () => {
      try {
        const res = await Api.get(`${INVOICES}/${id}`);

        if (res.data.status) {
          setInvoice(res.data.invoice);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      }
    };

    loadInvoice();
  }, [id]);

  if (!invoice && !error) {
    return <div className="loading">Loading invoice...</div>;
  }

  if (error) {
    return (
      <div className="error-box">
        Invoice not found or unauthorized
      </div>
    );
  }

  return (
    <div className="invoice-container">
      {/* HEADER */}
      <div className="header">
        <h2>Invoice #{invoice.id}</h2>
        <button
          onClick={() => router.push("/dashboard/invoices")}
          className="btn-back"
        >
          Back
        </button>
      </div>

      {/* DETAILS */}
      <div className="details-section">
        <div className="box">
          <h3>Seller Details</h3>
          <p><strong>Name:</strong> {invoice.seller?.name ?? "N/A"}</p>
          <p><strong>Email:</strong> {invoice.seller?.email ?? "N/A"}</p>
        </div>

        <div className="box">
          <h3>Client Details</h3>
          <p><strong>Name:</strong> {invoice.client_name}</p>
          <p><strong>Email:</strong> {invoice.client_email || "N/A"}</p>
          <p><strong>Phone:</strong> {invoice.client_phone || "N/A"}</p>
          <p><strong>Address:</strong> {invoice.client_address || "N/A"}</p>
        </div>
      </div>

      {/* ITEMS */}
      <table className="invoice-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Tax</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {invoice.items?.map((item) => (
            <tr key={item.id}>
              <td>{item.item_name}</td>
              <td>{item.quantity}</td>
              <td>₹{item.price}</td>
              <td>{item.tax}</td>
              <td>₹{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* TOTALS */}
      <div className="totals">
        <p>Subtotal: ₹{invoice.subtotal}</p>
        <p>Tax: ₹{invoice.tax}</p>
        <h3>Grand Total: ₹{invoice.total}</h3>
      </div>

      {/* STYLES */}
      <style jsx>{`
        .invoice-container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
          background: #fff;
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
          color: #fff;
          padding: 8px 14px;
          border-radius: 5px;
          border: none;
          cursor: pointer;
        }
        .details-section {
          display: flex;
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
        .invoice-table th,
        .invoice-table td {
          border: 1px solid #ccc;
          padding: 10px;
        }
        .invoice-table th {
          background: #f5f5f5;
        }
        .totals {
          text-align: right;
          margin-top: 20px;
        }
        .loading,
        .error-box {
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
