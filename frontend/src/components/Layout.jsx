import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Funkcja do pogrubiania aktywnej zakładki
  const getStyle = (path) => ({
    marginRight: '15px',
    textDecoration: 'none',
    color: location.pathname === path ? 'black' : 'gray',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
  });

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '0' }}>The Fridge</h1>
          <p style={{ margin: '0 0 10px 0', fontSize: '12px' }}>Food manager for your household</p>
        </div>
        <div>
          <Link to="/settings" style={{ marginRight: '15px', textDecoration: 'none', color: 'black' }}>⚙️ Settings</Link>
          <button onClick={handleLogout} style={{ padding: '5px 10px', cursor: 'pointer' }}>Log out</button>
        </div>
      </div>
      
      <nav style={{ marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <Link to="/home" style={getStyle('/home')}>Home</Link> |
        <Link to="/manage-food" style={{ ...getStyle('/manage-food'), marginLeft: '15px' }}>Manage food</Link> |
        <Link to="/shopping-lists" style={{ ...getStyle('/shopping-lists'), marginLeft: '15px' }}>Shopping lists</Link> |
        <Link to="/history" style={{ ...getStyle('/history'), marginLeft: '15px' }}>History</Link>
      </nav>

      {/* Tutaj będą się wyświetlać poszczególne podstrony */}
      <Outlet /> 
    </div>
  );
}