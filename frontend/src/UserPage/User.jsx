import React, { useState, useEffect } from 'react';

import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { checkAuth } from '../api.jsx';

import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import createWebSocketConnection from '../websocket.jsx'

import 'bootstrap/dist/css/bootstrap.min.css';

const api = axios.create({
  baseURL: 'http://usersservice.localhost:81/api',
});
const apiDevice = axios.create({
  baseURL: 'http://devicesservice.localhost:81/api',
});

const UserPage = () => {
  const [devices, setDevices] = useState([]);
  const [showDevices, setShowDevices] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userUsername, setUserUsername] = useState(null);
  const [loggedRole,setLoggedRole] = useState('');
  const [loggedUser, setLoggedUser] = useState('');


  const [userId,setUserId] = useState(null);

  useEffect(() => {
    const initialize = async () => {
      const userData = await checkAuth();
      if (userData) {
        setLoggedUser(userData.username);
        setLoggedRole(userData.role);
        setIsAuthenticated(true);
  
        const response = await api.get(`/users/getUser`, { params: { username: userData.username }, headers: {
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        }, });
        const userId = response.data.userid;
        setUserId(userId);
  
        console.log("Initializing WebSocket connection with userId:", userId);
  
        const onMessage = (message) => {
          alert(`New alert for user ${userId}: ${message}`);
        };
  
        const client = createWebSocketConnection(onMessage, userId);
  
        return () => {
          client.deactivate();
        };
      } else {
        setIsAuthenticated(false);
      }
    };
  
    initialize();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("userRole");
    setLogged(false);
    Navigate("/login");
  };

  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

 

  const fetchDevices = async () => {
    try {
      const response = await api.get(`/users/getUserDevices?username=${userUsername}`,{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      const deviceIds = response.data.deviceId;
      
      const deviceRequests = deviceIds.map((id) => apiDevice.get(`/devices/getDevice${id}`,{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },}));
      const deviceResponses = await Promise.all(deviceRequests);
      
      const devicesData = deviceResponses.map((res) => res.data);
      
      setDevices(devicesData);
      setShowDevices(true);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };

  return (
    <div className="user-page container-fluid" style={{ backgroundColor: '#242424', minHeight: '100vh' }}>
      <div className="user-container my-4 d-flex justify-content-center">
        <div className="card shadow-sm" style={{ width: '100%', maxWidth: '800px' }}>
          <div className="card-body">
            <div className="d-flex justify-content-between mb-3">
              <button 
                className="btn btn-primary" 
                onClick={fetchDevices}
              >
                Show Devices
              </button>
              <button className="btn btn-warning me-2" onClick = {() => (window.location.href = '/userchat')}> Chat</button>
              <button 
                className="btn btn-secondary" 
                onClick={handleLogout}
              >
                &lt; Back
              </button>
            </div>
  
            {showDevices && (
              <div className="user-table-container">
                <table className="table table-bordered table-dark">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Description</th>
                      <th>Address</th>
                      <th>Energy Consumption</th>
                      <th>User ID</th>
                    </tr>
                  </thead>
                  {
                    console.log(devices)
                    
                  }
                  <tbody>
                    {
                    devices.map((device) => (
                      <tr key={device.id}>
                        <td>{device.id}</td>
                        <td>{device.description}</td>
                        <td>{device.address}</td>
                        <td>{device.energyconsumption}</td>
                        <td>{device.userId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
  
  
};

export default UserPage;
