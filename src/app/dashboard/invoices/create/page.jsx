// 'use client';

// import { useState, useEffect } from "react";

// export default function CreateInvoicePage() {
//   const [items, setItems] = useState([]);
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [client, setClient] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const [totals, setTotals] = useState({
//     subtotal: 0,
//     tax: 0,
//     total: 0,
//   });

//   const API_URL = process.env.NEXT_PUBLIC_API_URL;

//   // Fetch seller items from backend (user must be logged in)
//   useEffect(() => {
//     fetch(`${API_URL}/my-items`, {
//       headers: {
//         Authorization: "Bearer " + localStorage.getItem("token"),
//       },
//     })
//       .then(res => res.json())
//       .then(data => {
//         if (data.status) setItems(data.items);
//       });
//   }, []);

//   // Update totals when items change
//   useEffect(() => {
//     let subtotal = 0;
//     let tax = 0;

//     selectedItems.forEach(item => {
//       subtotal += item.price * item.quantity;
//       tax += item.tax ?? 0;
//     });

//     setTotals({
//       subtotal,
//       tax,
//       total: subtotal + tax,
//     });
//   }, [selectedItems]);

//   const addItem = () => {
//     setSelectedItems([
//       ...selectedItems,
//       { item_id: "", quantity: 1, price: 0, tax: 0, total: 0 },
//     ]);
//   };

//   const updateItem = (index, key, value) => {
//     const updated = [...selectedItems];
//     updated[index][key] = value;

//     if (key === "quantity" || key === "price") {
//       updated[index].total = updated[index].quantity * updated[index].price;
//     }

//     setSelectedItems(updated);
//   };

//   const submitInvoice = async () => {
//     const payload = {
//       client_name: client.name,
//       client_email: client.email,
//       client_phone: client.phone,
//       client_address: client.address,
//       items: selectedItems,
//       subtotal: totals.subtotal,
//       tax: totals.tax,
//       total: totals.total,
//     };

//     const res = await fetch(`${API_URL}/invoices`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: "Bearer " + localStorage.getItem("token"),
//       },
//       body: JSON.stringify(payload),
//     });

//     const data = await res.json();
//     if (data.status) {
//       alert("Invoice Created Successfully!");
//       window.location.href = "/invoices";
//     } else {
//       alert(data.message);
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Create Invoice</h2>

//       {/* Client Section */}
//       <div>
//         <h4>Client Details</h4>
//         <input type="text" placeholder="Client Name"
//           onChange={(e) => setClient({...client, name: e.target.value})} />

//         <input type="email" placeholder="Email"
//           onChange={(e) => setClient({...client, email: e.target.value})} />

//         <input type="text" placeholder="Phone"
//           onChange={(e) => setClient({...client, phone: e.target.value})} />

//         <textarea placeholder="Address"
//           onChange={(e) => setClient({...client, address: e.target.value})}></textarea>
//       </div>

//       {/* Items Section */}
//       <div>
//         <h4>Invoice Items</h4>
//         <button type="button" onClick={addItem}>+ Add Item</button>

//         {selectedItems.map((it, idx) => (
//           <div key={idx} className="item-row">
//             <select
//               onChange={(e) =>
//                 updateItem(idx, "item_id", parseInt(e.target.value))
//               }
//             >
//               <option value="">Select item</option>
//               {items.map(item => (
//                 <option key={item.id} value={item.id}>
//                   {item.name} (${item.price})
//                 </option>
//               ))}
//             </select>

//             <input type="number"
//               placeholder="Qty"
//               value={it.quantity}
//               onChange={(e) =>
//                 updateItem(idx, "quantity", parseInt(e.target.value))
//               }
//             />
 
//             <input type="number"
//               placeholder="Price"
//               value={it.price}
//               onChange={(e) =>
//                 updateItem(idx, "price", parseFloat(e.target.value))
//               }
//             />

//             <input type="number"
//               placeholder="Tax"
//               value={it.tax}
//               onChange={(e) =>
//                 updateItem(idx, "tax", parseFloat(e.target.value))
//               }
//             />

//             <strong>Total: ₹{it.total}</strong>
//           </div>
//         ))}
//       </div>

//       {/* Totals */}
//       <div>
//         <h4>Summary</h4>
//         <p>Subtotal: ₹{totals.subtotal}</p>
//         <p>Tax: ₹{totals.tax}</p>
//         <h3>Total: ₹{totals.total}</h3>
//       </div>

//       <button className="btn btn-primary" onClick={submitInvoice}>
//         Create Invoice
//       </button>
//     </div>
//   );
// }
 "use client";

import { useEffect, useState } from "react";
import Api from "@/api/AxiosInterceptors";
import { INVOICES_ITEM, STORE_INVOICES } from "@/utils/api";
import "./invoice.css";
import { useRouter } from "next/navigation";

export default function CreateInvoice() {
  const router = useRouter();

  /* ---------------- STATES ---------------- */
  const [items, setItems] = useState([]);

  const [rows, setRows] = useState([
    { item_id: "", item_name: "", quantity: 1, price: 0, tax: 0 },
  ]);

  const [client, setClient] = useState({
    client_name: "",
    client_email: "",
    client_phone: "",
    client_address: "",
  });

  const [totals, setTotals] = useState({
    subtotal: "0.00",
    tax: "0.00",
    total: "0.00",
  });

  /* ---------------- LOAD ITEMS ---------------- */
  useEffect(() => {
    const loadItems = async () => {
      try {
        const res = await Api.get(INVOICES_ITEM);
        if (res.data.status) {
          setItems(res.data.items);
        }
      } catch (err) {
        console.error("Failed to load items", err);
      }
    };
    loadItems();
  }, []);

  /* ---------------- CALCULATE TOTALS ---------------- */
  useEffect(() => {
    let subtotal = 0;
    let taxTotal = 0;

    rows.forEach((row) => {
      const qty = Number(row.quantity) || 0;
      const price = Number(row.price) || 0;
      const tax = Number(row.tax) || 0;

      const amount = qty * price;
      subtotal += amount;
      taxTotal += (amount * tax) / 100;
    });

    setTotals({
      subtotal: subtotal.toFixed(2),
      tax: taxTotal.toFixed(2),
      total: (subtotal + taxTotal).toFixed(2),
    });
  }, [rows]);

  /* ---------------- UPDATE ROW ---------------- */
  const updateRow = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;

    if (field === "item_id") {
      const selected = items.find((it) => it.id === Number(value));
      if (selected) {
        updated[index].item_id = Number(value);
        updated[index].item_name = selected.item_name;
        updated[index].price = selected.price;
        updated[index].tax = selected.tax ?? 0;
      }
    }

    setRows(updated);
  };

  /* ---------------- ADD ROW ---------------- */
  const addRow = () => {
    setRows([
      ...rows,
      { item_id: "", item_name: "", quantity: 1, price: 0, tax: 0 },
    ]);
  };

  /* ---------------- SUBMIT ---------------- */
  const submitForm = async () => {
    if (!client.client_name) {
      alert("Client name is required");
      return;
    }

    for (const row of rows) {
      if (!row.item_name || row.quantity <= 0 || row.price <= 0) {
        alert("Please fill all item details correctly");
        return;
      }
    }

    try {
      const payload = {
        ...client,
        items: rows.map((row) => {
          const amount = row.quantity * row.price;
          const taxAmount = (amount * row.tax) / 100;

          return {
            item_id: row.item_id || null,
            item_name: row.item_name,
            quantity: Number(row.quantity),
            price: Number(row.price),
            tax: Number(row.tax),
            total: amount + taxAmount,
          };
        }),
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
      };

      const res = await Api.post(STORE_INVOICES, payload);

      if (res.data.status) {
        alert("Invoice Created Successfully!");
        router.push("/dashboard/invoices");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create invoice");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="container invoice-page">
      <div className="top-header">
        <h2>Create Invoice</h2>
        <button
          onClick={() => router.push("/dashboard/invoices")}
          className="btn btn-primary"
        >
          Back
        </button>
      </div>

      {/* CLIENT DETAILS */}
      <div className="card">
        <h4>Client Details</h4>

        <input
          className="form-control mb-2"
          placeholder="Client Name"
          onChange={(e) =>
            setClient({ ...client, client_name: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e) =>
            setClient({ ...client, client_email: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Phone"
          onChange={(e) =>
            setClient({ ...client, client_phone: e.target.value })
          }
        />

        <textarea
          className="form-control mb-2"
          placeholder="Address"
          onChange={(e) =>
            setClient({ ...client, client_address: e.target.value })
          }
        />
      </div>

      {/* ITEMS */}
      <div className="card">
        <h4>Invoice Items</h4>

        {rows.map((row, i) => {
          const rowAmount = row.quantity * row.price;
          const rowTax = (rowAmount * row.tax) / 100;

          return (
            <div className="row item-row" key={i}>
              <div className="col-md-3">
                <select
                  className="form-control"
                  value={row.item_id}
                  onChange={(e) =>
                    updateRow(i, "item_id", e.target.value)
                  }
                >
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.item_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  value={row.quantity}
                  onChange={(e) =>
                    updateRow(i, "quantity", e.target.value)
                  }
                />
              </div>

              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  value={row.price}
                  onChange={(e) =>
                    updateRow(i, "price", e.target.value)
                  }
                />
              </div>

              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  value={row.tax}
                  onChange={(e) =>
                    updateRow(i, "tax", e.target.value)
                  }
                />
              </div>

              <div className="col-md-3">
                <input
                  readOnly
                  className="form-control"
                  value={(rowAmount + rowTax).toFixed(2)}
                />
              </div>
            </div>
          );
        })}

        <button className="btn btn-secondary" onClick={addRow}>
          Add Item
        </button>
      </div>

      {/* TOTALS */}
      <div className="card">
        <div className="row">
          <div className="col-md-4">
            <label>Subtotal</label>
            <input className="form-control" readOnly value={totals.subtotal} />
          </div>

          <div className="col-md-4">
            <label>Tax</label>
            <input className="form-control" readOnly value={totals.tax} />
          </div>

          <div className="col-md-4">
            <label>Total</label>
            <input className="form-control" readOnly value={totals.total} />
          </div>
        </div>
      </div>

      <button className="btn btn-success" onClick={submitForm}>
        Create Invoice
      </button>
    </div>
  );
}
