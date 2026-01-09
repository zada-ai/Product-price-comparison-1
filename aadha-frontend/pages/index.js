import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchProduct = async () => {
    const res = await fetch("http://localhost:3001/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    setResults(data.results);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Deals & Price Research</h1>

      <input
        type="text"
        placeholder="Enter product keyword or link"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 10, width: 300 }}
      />

      <br /><br />

      <button onClick={searchProduct} style={{ padding: 10 }}>
        Search
      </button>

      <div style={{ marginTop: 30 }}>
        {results.map((item, i) => (
          <div key={i} style={{ border: "1px solid #ccc", padding: 15, marginBottom: 10 }}>
            <h3>{item.website}</h3>
            <p>{item.title}</p>
            <strong>{item.price}</strong><br />
            <a href={item.link} target="_blank">View Product</a>
          </div>
        ))}
      </div>
    </div>
  );
}