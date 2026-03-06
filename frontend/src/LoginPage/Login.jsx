import React, { useState } from "react";
//import "./Login.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { Navigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://usersservice.localhost:81/api",
});

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [logged, setLogged] = useState(false);
  const [goHome, setGoHome] = useState(false);
  const [token,setToken]  = useState("");


  const handleLogin = async () => {
    try {
      const response = await api.post(
        '/users/login',
        {
          username: username,
          password: password,
        }
      );
      setRole(response.data.role);
      setToken(response.data.token);
      
      if (response.data.message === "success") {
        // Store the token in sessionStorage
        sessionStorage.setItem("authToken", response.data.token);
        sessionStorage.setItem("userRole", response.data.role); // Store role if needed
        setLogged(true);
      } else {
        console.log("Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleGoHome = () => {
    setGoHome(true);
  };

  if (goHome) {
    return <Navigate to="/" replace />;
  }

  if (logged) {
    switch (role) {
      case "admin":
        console.log("The new role:" + role);
        return <Navigate to="/adminpage" replace />;
      case "user":
        return <Navigate to="/userpage" replace />;
      default:
        break;
    }
  }

  return (
    <>
      <div className="background-overlay"></div>
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <form
          className="login-form border rounded p-4 bg-light shadow"
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
        >
          <h2 className="text-center mb-4">Login</h2>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username:
            </label>
            <input
              className="form-control"
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password:
            </label>
            <input
              className="form-control"
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-2">
            Log In
          </button>
          <button
            type="button"
            className="btn btn-secondary w-100"
            onClick={handleGoHome}
          >
            &lt; Back
          </button>
        </form>
      </div>
    </>
  );
}
