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
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/adjust", "PATCH", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Field Supply</small>
        <h1>Your cart</h1>
        <p>Adjust quantities before placing your order.</p>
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
          <button
            aria-label={"Remove one " + item.product}
            disabled={busy || item.quantity <= 1}
            onClick={() => save(item.id, { quantity: item.quantity - 1 })}
          >
            −
          </button>
          {item.quantity}
          <button
            aria-label={"Add one " + item.product}
            disabled={busy || item.quantity >= 20}
            onClick={() => save(item.id, { quantity: item.quantity + 1 })}
          >
            +
          </button>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
