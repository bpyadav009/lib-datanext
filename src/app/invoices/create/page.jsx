"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { invoiceApi } from "@/utils/api";

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch invoices
  const loadInvoices = async () => {
    try {
      const res = await invoiceApi.getInvoices();
      setInvoices(res.data.invoices || []);
    } catch (error) {
      console.error("Failed to load invoices", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  // Delete invoice
  const handleDelete = async (id) => {
    if (!confirm("Delete invoice?")) return;

    try {
      await invoiceApi.deleteInvoice(id);
      setInvoices((prev) => prev.filter((invoice) => invoice.id !== id));
    } catch (error) {
      console.error("Failed to delete invoice", error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Invoices</h2>
        <Link href="/dashboard/invoices/create" className="btn btn-primary">
          Create Invoice
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : invoices.length === 0 ? (
        <p>No invoices found.</p>
      ) : (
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
                <td>
                  {new Date(invoice.created_at).toLocaleDateString("en-IN")}
                </td>

                <td>
                  <Link
                    href={`/dashboard/invoices/${invoice.id}`}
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
      )}
    </div>
  );
}
