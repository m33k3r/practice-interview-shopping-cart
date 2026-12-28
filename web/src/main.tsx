import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/lines";
function App() {
  const [items, setItems] = useState<domain.Line[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);

  return (
    <main>
      <header>
        <small>Field Supply</small>
        <h1>Your cart</h1>
        <p>Review products and quantities in a sample cart.</p>
      </header>
      <strong>Subtotal · {domain.money(domain.subtotal(items))}</strong>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>{item.product}</strong>
            <p>{domain.money(item.price_cents)} each</p>
          </div>
          <span>Quantity · {item.quantity}</span>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
