import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Footer from './Footer';
import HomePage from './HomePage';
import RegisterPage from './RegisterPage';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column vh-100">
       
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
           
          </Routes>
        </div>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
