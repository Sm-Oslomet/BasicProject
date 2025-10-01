import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'; // for ikoner
import logo from './assert/quiz.jpg';

function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto border-top border-light py-3">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Logo */}
        <div className="mb-2 mb-md-0">
          <img src={logo} alt="Logo" height="50" />
        </div>

        {/* Sosiale ikoner */}
        <div className="mb-2 mb-md-0">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light mx-2">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-light mx-2">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-light mx-2">
            <FaInstagram />
          </a>
        </div>

        {/* Rettigheter */}
        <div>
          <small className="text-light">
            &copy; {new Date().getFullYear()} Alle rettigheter reservert
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
