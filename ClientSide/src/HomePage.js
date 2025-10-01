import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import './App.css';
import logo from './assert/quiz.jpg'; // Pass på at filen finnes her
import logo2 from './assert/Firefly_quize1.jpg'; 
// Navbar-komponent
function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid">
        {/* Logo alltid til venstre */}
        <a className="navbar-brand" href="/">
          <img src={logo} alt="Logo" height="40" />
        </a>
      </div>
    </nav>
  );
}

function HomePage() {
  const handleLogin = (e) => {
    e.preventDefault();
    alert('Logg inn med brukernavn/passord');
  };
    const navigate = useNavigate();

  const handleGuestLogin = () => {
    alert('Logg inn som gjest');
  };

 const handleRegister = () => {
    navigate('/register'); // naviger til register-side
  };

  return (
    <div className="App d-flex flex-column vh-100">
      {/* Navbar øverst */}
      <Navbar />

      {/* Hovedinnhold: logo til venstre, login-boks til høyre */}
      <div className="d-flex flex-grow-1 bg-light">
        {/* Venstre side med stor logo */}
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <img src={logo2} alt="Logo" style={{ height: '300px' }} />
        </div>

        {/* Høyre side med login-boks */}
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <div className="login-box card p-4" style={{ minWidth: '300px' }}>
            <h1 className="mb-3 text-center">Logg inn</h1>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Brukernavn" required />
              </div>
              <div className="mb-3">
                <input type="password" className="form-control" placeholder="Passord" required />
              </div>
              <button type="submit" className="btn btn-success w-100 mb-2">
                Logg inn
              </button>
            </form>

           <button onClick={handleGuestLogin} className="btn btn-success w-100 mb-2">
              Gjest loging
            </button>

           <button onClick={handleRegister} className="btn btn-warning w-100">
              Registrer ny bruker
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
