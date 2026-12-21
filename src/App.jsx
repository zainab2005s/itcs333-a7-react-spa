import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadItems() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error();
        const json = await res.json();
        setItems(Array.isArray(json) ? json : json.data);
      } catch {
        setError('Failed to load items.');
      } finally {
        setLoading(false);
      }
    }
    loadItems();
  }, []);

  async function addItem(name) {
    setError('');
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems((current) => [...current, json.data ?? json]);
      return true;
    } catch {
      setError('Failed to add item.');
      return false;
    }
  }

  if (loading) return <p role="status">Loading...</p>;

  return (
    <div>
      <h1>Items</h1>
      {error && <p role="alert">{error}</p>}
      <ItemList items={items} onSelect={setSelected} />
      {selected && <ItemDetail item={selected} />}
      <AddItemForm onAdd={addItem} />
    </div>
  );
}
