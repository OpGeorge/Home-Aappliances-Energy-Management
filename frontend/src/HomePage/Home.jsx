import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure Bootstrap is imported

const HomePage = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100 vw-100 text-center"
      style={{
        backgroundImage: "url('/Lighning.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden', // Ensures no scrollbars appear
      }}
    >
      <h1
        className="display-3 fw-bold text-uppercase text-white"
        style={{
          WebkitTextStroke: '1px black', // Black outline
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.7)', // Adds a subtle shadow
        }}
      >
        Your Energy
      </h1>
      <button
        className="btn btn-lg btn-light mt-4 px-5 py-3"
        onClick={handleLoginClick}
      >
        To Login
      </button>
    </div>
  );
};

export default HomePage;
