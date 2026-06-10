import { useState } from 'react';

export default function ShoppingLists() {
  const [items, setItems] = useState([
    { id: 1, name: 'Apples', amount: 1, unit: 'kg', done: false },
    { id: 2, name: 'Tomatoes', amount: 1, unit: 'kg', done: false },
    { id: 3, name: 'Milk', amount: 2, unit: 'l', done: true },
  ]);

  const toggleDone = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const activeItems = items.filter(i => !i.done);
  const doneItems = items.filter(i => i.done);

  return (
    <div>
      <h2 style={{ borderBottom: '1px solid black', display: 'inline-block' }}>Active</h2>
      
      <div style={{ border: '1px solid black', borderRadius: '10px', padding: '15px', marginBottom: '20px', maxWidth: '400px' }}>
        <h4 style={{ margin: '0 0 10px 0' }}>20.05.2026</h4>
        {activeItems.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span>{item.name}</span>
            <span>
              {item.amount}{item.unit} 
              <input type="checkbox" checked={item.done} onChange={() => toggleDone(item.id)} style={{ marginLeft: '10px' }} />
            </span>
          </div>
        ))}
        {activeItems.length === 0 && <p style={{ fontSize: '12px' }}>Wszystko kupione!</p>}
      </div>

      <h2 style={{ borderBottom: '1px solid black', display: 'inline-block' }}>Done</h2>
      <div style={{ color: 'gray', padding: '15px', maxWidth: '400px' }}>
        {doneItems.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', textDecoration: 'line-through' }}>
            <span>{item.name}</span>
            <span>
              {item.amount}{item.unit}
              <input type="checkbox" checked={item.done} onChange={() => toggleDone(item.id)} style={{ marginLeft: '10px' }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}