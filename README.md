# React + .NET CRUD App

A full-stack sample showing a React front end consuming an ASP.NET Core Web API for create, read, update and delete operations.

> Original sample code only — no confidential or client data.

## Features

- React hooks (`useState`, `useEffect`) for state and data loading
- Fetch-based API service layer with error handling
- Add / edit form with basic validation
- Delete with confirmation and list refresh
- Loading and error states for a better user experience

## Tech stack

React · JavaScript · ASP.NET Core Web API · EF Core · SQL Server

## Run locally

```bash
# Backend
cd api && dotnet run

# Frontend (new terminal)
cd client && npm install && npm run dev
```

Set the API base URL in the client (for example `VITE_API_URL=https://localhost:5001/api`).

## Example: React component

See [`ProductList.jsx`](./ProductList.jsx) in this repository for the full component.

```jsx
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL ?? "https://localhost:5001/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API}/products`);
      if (!res.ok) throw new Error("Failed to load products");
      setProducts(await res.json());
    } catch (e) { setError(e.message); }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`${API}/products/${id}`, { method: "DELETE" });
    load();
  };

  if (error) return <p role="alert">{error}</p>;
  return (
    <ul>
      {products.map(p => (
        <li key={p.id}>{p.name} — ₹{p.price}
          <button onClick={() => remove(p.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

## Author

Ashish Kumar Singh — .NET & React Developer, Greater Noida.
