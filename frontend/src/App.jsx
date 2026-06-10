import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
        
        {/* Zaślepka na główną aplikację (Po zalogowaniu) */}
        <Route path="/home" element={<h2>Witaj w lodówce! Zaraz zrobimy tu makietę nr 4!</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;