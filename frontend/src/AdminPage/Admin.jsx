import React, { useState, useEffect } from 'react';
import './Admin.css';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import { checkAuth } from '../api.jsx';
import createWebSocketConnection from '../websocket.jsx'



import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const api = axios.create({
  baseURL: 'http://usersservice.localhost:81/api'// Adjust the base URL as necessary
});
const apiDevice = axios.create({
    baseURL: 'http://devicesservice.localhost:81/api'
})



const Admin = () => {
  // User management states
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [userUsername, setUserUsername] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [userRole, setUserRole] = useState('');
  
  // Device management states
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState('');
  const [deviceDescription, setDeviceDescription] = useState('');
  const [deviceAddress, setDeviceAddress] = useState('');
  const [deviceEnergyConsumption, setDeviceEnergyConsumption] = useState('');
  const [deviceUserId, setDeviceUserId] = useState('');
  const [showDevices, setShowDevices] = useState(false);

  const [userDevices,setUserDevices]=useState([]);
  const [loggedUser, setLoggedUser] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [loggedRole,setLoggedRole] = useState('');



  
  // const fetchUserId = async (username) => {
  //   try {
  //     const response = await api.get(`/users/getUser`, { params: { username } });
  //     setUserId(response.data.userid); 
  //     console.log("\n\n"+ response.data.userid + "\n\n");
  //   } catch (error) {
  //     console.error('Error fetching user ID:', error);
  //   }
  // };

  // useEffect(() => {
  //   const verifyUser = async () => {
  //     const userData = await checkAuth();
  //     if (userData) {
  //       setLoggedUser(userData.username);
  //       setLoggedRole(userData.role);
  //       setIsAuthenticated(true);
  //       fetchUserId(userData.username);
  //     } else {
  //       setIsAuthenticated(false);
  //     }
  //   };
  //   verifyUser();
  
  // }, []);

  useEffect(() => {
    const token = sessionStorage.getItem("authToken");
    if (!token) {
      // Redirect to login if no token
      Navigate("/login");
    } else {
      // Use the token for API requests or validation
      console.log("Token retrieved:", token);
    }
  }, []);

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

  
  
  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  if(loggedRole === "user"){
    return <Navigate to="/login" replace />;
  }
  

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users/getAll',{ headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchDevices = async () => {
    try {
      const response = await apiDevice.get('/devices/getAll',{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },}); // Replace with your actual endpoint
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };


  const handleAddUser = async(e) =>{
    e.preventDefault();
    if (!userName || !userUsername || !userPassword || !userRole) {
      console.error('All fields are required.');
      alert('Please fill in all the fields before creating a user.'); // Optional: Display an alert to the user
      return; // Exit the function if any field is missing
    }

    try{
      const response = await api.post('/users/create',{name:userName,username:userUsername,password:userPassword,role:userRole},{ headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
    
      console.log("Succes creating user with username "+userUsername);

  }
  catch(error){
      console.error('Error Creating the user:',error);
  }
  }

  const handleDeleteUser = async (e) => {
    e.preventDefault();

    if ( !userUsername ) {
      console.error('All fields are required.');
      alert('Please fill in only the "username" field before deleting a user.'); 
      return; 
    }

    if (!userUsername) {
      console.error("No username entered");
      return;
    }

    try{
        const response = await api.delete(`/users/deleteUser?username=${userUsername}`,{ headers: {
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },});
       
        setUserUsername('');
        console.log("Succes deleting user with username "+userUsername);

    }
    catch(error){
        console.error('Error Deleting the user:',error);
    }
    // Implement delete user functionality
  };

  const handleUpdateUser = async () => {

    if (!userName || !userUsername || !userPassword || !userRole) {
      console.error('All fields are required.');
      alert('Please fill in all the fields before updating a user.'); // Optional: Display an alert to the user
      return; // Exit the function if any field is missing
    }


    try{
        const response = await api.put('/users/updateUser',{name:userName,username:userUsername,password:userPassword,role:userRole},{ headers: {
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },});
        console.log(userName);
        
        alert(`Updated user ${userName} successfuly`);

    }catch(error){
        console.error('Error Updating the user:',error);
    }

    // Implement update user functionality
  };

  const handleAddDevice = async(e) =>{
    e.preventDefault();

    if (!deviceId || !deviceDescription || !deviceAddress || !deviceEnergyConsumption || !deviceUserId) {
      console.error('All fields are required.');
      alert('Please fill in all the fields before creating a device.'); // Optional: Display an alert to the user
      return; // Exit the function if any field is missing
    }
    if (isNaN(deviceEnergyConsumption)) {
      console.error('Energy consumption must be a number.');
      alert('Energy consumption must be a valid number.');
      return;
    }

    try{
      const response = await apiDevice.post('/devices/create',{description:deviceDescription,address:deviceAddress,energyconsumption:deviceEnergyConsumption,userId:deviceUserId},{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      console.log("Succes creating device with description "+deviceDescription);

  }
  catch(error){
      console.error('Error Creating the device:',error);
  }
  }

  const handleDeleteDevice = async (e) => {

    e.preventDefault();

    if (!deviceId) {
      
      alert("No device Id entered");
      return;
    }

    try{
      const response = await apiDevice.delete(`/devices/deleteDevice?id=${deviceId}`,{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      setDeviceId('');
      console.log("Success deleting the device");
    }
    catch(error){
      console.error('Error Deleting the device:',error);
    }

    
  };

  const handleUpdateDevice = async () => {
    if (!deviceId || !deviceDescription || !deviceAddress || !deviceEnergyConsumption || !deviceUserId) {
      console.error('All fields are required.');
      alert('Please fill in all the fields before updating a device.'); // Optional: Display an alert to the user
      return; // Exit the function if any field is missing
    }
    if (isNaN(deviceEnergyConsumption)) {
      console.error('Energy consumption must be a number.');
      alert('Energy consumption must be a valid number.');
      return;
    }

    try{
      const response = await apiDevice.put(`/devices/updateDevice?id=${deviceId}`,{description:deviceDescription,address:deviceAddress,energyconsumption:deviceEnergyConsumption,userId:deviceUserId},{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      setDeviceId('');
      setDeviceDescription('');
      setDeviceAddress('');
      setDeviceEnergyConsumption('');
      setDeviceUserId('');
      console.log(`Updated device ${deviceDescription} successfuly`);

  }catch(error){
      console.error('Error Updating the device:',error);
  }

  };

  const fetchDevicesForUser = async () => {
    try {
      console.log("help me why does it say this" + loggedUser);
      const response = await api.get(`/users/getUserDevices?username=${loggedUser}`,{ headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },});
      
      const userDeviceIds = response.data.deviceId;
      
      const deviceRequests = userDeviceIds.map((id) => apiDevice.get(`/devices/getDevice${id}`,{headers: {
        Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
      },}));
      const deviceResponses = await Promise.all(deviceRequests);
      
      const devicesData = deviceResponses.map((res) => res.data);
      
      
      setUserDevices(devicesData);
      setShowDevices(true);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };



  return (
    <>
      <div className="container-fluid p-0" style={{ backgroundColor: '#242424', minHeight: '100vh' }}>
        <div className="row justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
          <div className="col-md-6 d-flex flex-column justify-content-center align-items-center"> {/* Centered content */}
            {/* Left Side - User Management */}
            <div className="admin-box mb-4" style={{ maxHeight: '40vh', overflowY: 'auto', width: '100%' }}>
              <button onClick={fetchUsers} className="btn btn-primary">Users</button>
              {users.length > 0 && (
                <div className="table-responsive">
                  <table className="table table-striped text-light">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.username}</td>
                          <td>{user.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* User Update/Delete Section */}
            <div className="admin-update-container mb-4" style={{ width: '100%' }}>
              <h3 className="text-light">Update/Delete User</h3>
              <div className="mb-3">
                
                <input type="text" className="form-control mb-2" placeholder="Name" value={userName} onChange={(e) => setUserName(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Username" value={userUsername} onChange={(e) => setUserUsername(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Password" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Role" value={userRole} onChange={(e) => setUserRole(e.target.value)} />
              </div>
              <div className="d-flex">
              <button className="btn btn-success me-2" onClick={handleAddUser}>Add</button> {/* Add User Button */}
                <button className="btn btn-warning me-2" onClick={handleUpdateUser}>Update</button>
                <button className="btn btn-danger" onClick={handleDeleteUser}>Delete</button>
                <button className="btn btn-warning me-2" onClick = {() => (window.location.href = '/adminchat')}> Chat</button>
              </div>
            </div>
          </div>

          {/* Right Side - Device Management */}
          <div className="col-md-6 d-flex flex-column justify-content-center align-items-center"> {/* Centered content */}
            <div className="admin-box mb-4" style={{ maxHeight: '40vh', overflowY: 'auto', width: '100%' }}>
              <button onClick={fetchDevices} className="btn btn-primary">Devices</button>
              {devices.length > 0 && (
                <div className="table-responsive">
                  <table className="table table-striped text-light">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Description</th>
                        <th>Address</th>
                        <th>Energy Consumption</th>
                        <th>User ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {devices.map((device) => (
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

            {/* Device Update/Delete Section */}
            <div className="admin-update-container" style={{ width: '100%' }}>
              <h3 className="text-light">Update/Delete Device</h3>
              <div className="mb-3">
                <input type="text" className="form-control mb-2" placeholder="Device ID" value={deviceId} onChange={(e) => setDeviceId(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Description" value={deviceDescription} onChange={(e) => setDeviceDescription(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Address" value={deviceAddress} onChange={(e) => setDeviceAddress(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="Energy Consumption" value={deviceEnergyConsumption} onChange={(e) => setDeviceEnergyConsumption(e.target.value)} />
                <input type="text" className="form-control mb-2" placeholder="User ID" value={deviceUserId} onChange={(e) => setDeviceUserId(e.target.value)} />
              </div>
              <div className="d-flex">
                <button className="btn btn-success me-2" onClick={handleAddDevice}>Add</button> {/* Add Device Button */}
                <button className="btn btn-warning me-2" onClick={handleUpdateDevice}>Update</button>
                <button className="btn btn-danger" onClick={handleDeleteDevice}>Delete</button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width blue button to redirect to Home */}
        <div className="row">
          <div className="col-12 mb-2">
            <button 
              className="btn btn-primary w-100 text-white"
              style={{ height: '50px' }}
              onClick={() => (window.location.href = '/')}
            >
              Go to Login
            </button>
          </div>
        </div>
          
        

        {/* Device fetching box similar to the user page */}
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <button 
                    className="btn btn-primary"
                    onClick={fetchDevicesForUser}
                  >
                    Show User Devices
                  </button>
                </div>
                {showDevices && (
                  <div className="table-responsive">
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
                      <tbody>
                        {userDevices.map((device) => (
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
      </div>
    </>
  );


  
  
  
};

export default Admin;