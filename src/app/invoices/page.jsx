"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function InvoiceList() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/invoices`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setInvoices(data.data || data));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete invoice?")) return;

    await fetch(`${API_URL}/invoices/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    setInvoices(invoices.filter((i) => i.id !== id));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Invoices</h2>
        <Link href="/invoices/create" className="btn btn-primary">
          Create Invoice
        </Link>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Client</th>
            <th>Total</th>
            <th>Created</th>
            <th width="160">Action</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td>{invoice.id}</td>
              <td>{invoice.client_name}</td>
              <td>₹{invoice.total}</td>
              <td>{new Date(invoice.created_at).toLocaleDateString("en-IN")}</td>

              <td>
                <Link
                  href={`/invoices/${invoice.id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  View
                </Link>

                <button
                  onClick={() => handleDelete(invoice.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete 
                </button> 
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
