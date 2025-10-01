import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import logo from './assert/quiz.jpg';

function RegisterPage() {
  return (
    <div className="App d-flex flex-column vh-100 justify-content-center align-items-center bg-light">
      <img src={logo} alt="Logo" style={{ height: '100px' }} className="mb-3" />
      <div className="card p-4" style={{ minWidth: '300px' }}>
        <h1 className="mb-3 text-center">Registrer ny bruker</h1>
        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Brukernavn" required />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="E-post" required />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Passord" required />
          </div>
          <button type="submit" className="btn btn-success w-100 mb-2">
            Registrer
          </button>
        </form>
        <Link to="/">
          <button className="btn btn-warning w-100">
            Tilbake til Hjem
          </button>
        </Link>
      </div>
    </div>
  );
}

export default RegisterPage;
