import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ManageFood() {
  const [food, setFood] = useState([]);
  // Stany dla nowego produktu
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Fruits');
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState('kg');
  
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // [READ] Pobieranie jedzenia przy starcie
  useEffect(() => {
    if (!token) {
      navigate('/login'); // Jeśli nie ma tokenu, wyrzuć do logowania
      return;
    }

    fetch('http://localhost:3000/api/food', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setFood(data))
    .catch(err => console.error(err));
  }, [token, navigate]);

  // [CREATE] Dodawanie nowego jedzenia
  const handleAddFood = async (e) => {
    e.preventDefault();
    
    const response = await fetch('http://localhost:3000/api/food', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, category, amount, unit })
    });

    if (response.ok) {
      const newFood = await response.json();
      setFood([...food, newFood]); // Dodaj do tabelki bez przeładowania strony!
      setName(''); // Wyczyść input
      setAmount(1);
    }
  };

  // [UPDATE] Aktualizacja ilości (+ i -)
  const updateQuantity = async (id, currentAmount, change) => {
    const newAmount = currentAmount + change;
    if (newAmount < 0) return; // Nie można mieć mniej niż 0

    const response = await fetch(`http://localhost:3000/api/food/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ amount: newAmount })
    });

    if (response.ok) {
      // Zaktualizuj tylko ten jeden wiersz w tabelce
      setFood(food.map(item => item._id === id ? { ...item, amount: newAmount } : item));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <h3>Your Food Status</h3>
      <div style={{ padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px', marginBottom: '30px' }}>
        <ul style={{ margin: 0 }}>
          <li>Apples level is low!</li>
          <li>3 items remaining from shopping lists.</li>
        </ul>
      </div>

      <h3>Your Food</h3>
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginBottom: '30px' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <th style={{ padding: '10px 0' }}>Product</th>
            <th>Category</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {food.map(item => (
            <tr key={item._id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px 0' }}>{item.name} ({item.unit})</td>
              <td>{item.category}</td>
              <td style={{ display: 'flex', gap: '10px', alignItems: 'center', paddingTop: '8px' }}>
                <button onClick={() => updateQuantity(item._id, item.amount, -1)} style={{ cursor: 'pointer' }}>-</button>
                <span style={{ width: '20px', textAlign: 'center' }}>{item.amount}</span>
                <button onClick={() => updateQuantity(item._id, item.amount, 1)} style={{ cursor: 'pointer' }}>+</button>
              </td>
            </tr>
          ))}
          {food.length === 0 && <tr><td colSpan="3" style={{ padding: '10px', textAlign: 'center' }}>Lodówka jest pusta.</td></tr>}
        </tbody>
      </table>

      {/* Formularz dodawania jedzenia */}
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h4>Add new food</h4>
        <form onSubmit={handleAddFood} style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px' }}>Name</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="np. Apples" style={{ padding: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px' }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '6px' }}>
              <option>Fruits</option>
              <option>Vegetables</option>
              <option>Dairy</option>
              <option>Meat</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px' }}>Amount</label>
            <input type="number" min="1" value={amount} onChange={e => setAmount(Number(e.target.value))} style={{ padding: '5px', width: '60px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px' }}>Unit</label>
            <select value={unit} onChange={e => setUnit(e.target.value)} style={{ padding: '6px' }}>
              <option>kg</option>
              <option>g</option>
              <option>ml</option>
              <option>l</option>
              <option>szt.</option>
            </select>
          </div>
          <button type="submit" style={{ padding: '6px 15px', backgroundColor: 'black', color: 'white', border: 'none', cursor: 'pointer' }}>Add</button>
        </form>
      </div>

    </div>
  );
}