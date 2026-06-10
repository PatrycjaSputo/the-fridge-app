import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import Layout from './components/Layout';
import Home from './pages/Home';
import ManageFood from './pages/ManageFood';
import ShoppingLists from './pages/ShoppingLists';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
        
        {/* Grupa widoków wewnątrz wspólnego menu (Layout) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/manage-food" element={<ManageFood />} />
          <Route path="/shopping-lists" element={<ShoppingLists />} />
          <Route path="/history" element={<h2>Tutaj będzie Historia (Makieta 3)</h2>} />
          <Route path="/settings" element={<h2>Tutaj będą Ustawienia (Makieta 1 i 6)</h2>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;