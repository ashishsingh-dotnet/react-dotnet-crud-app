// Sample React CRUD component — original demo code, no client data.
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL ?? "https://localhost:5001/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/products`);
      if (!res.ok) throw new Error("Failed to load products");
      setProducts(await res.json());
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (event) => {
    event.preventDefault();
    if (!name.trim() || Number(price) <= 0) {
      setError("Enter a valid name and price.");
      return;
    }
    const res = await fetch(`${API}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), price: Number(price) }),
    });
    if (!res.ok) { setError("Could not add product."); return; }
    setName(""); setPrice("");
    load();
  };

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`${API}/products/${id}`, { method: "DELETE" });
    load();
  };

  if (loading) return <p>Loading products…</p>;

  return (
    <section>
      <h1>Products</h1>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={add}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" type="number" min="0" step="0.01" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} — ₹{p.price}
            <button onClick={() => remove(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
