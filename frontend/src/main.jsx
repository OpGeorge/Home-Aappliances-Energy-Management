import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

 // Import the updated store
import App from './App';
import Login from './LoginPage/Login';
import User from './UserPage/User';
import Home from './HomePage/Home';
import Admin2 from './testadmin/Admin2';
import User2 from './testUser/User2';
import Admin from './AdminPage/Admin';
import AdminChat from './AdminChatPage/AdminChat';
import UserChat from './UserChatPage/UserChat';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';




const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/userpage', element: <User /> },
  { path: '/home', element: <Home /> },
  { path: '/adminpage', element: <Admin /> },
  { path: '/adminchat',element: <AdminChat/>},
  { path: '/userchat',element: <UserChat/>}
]);


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="d-flex justify-content-center align-items-center vh-100">
      <RouterProvider router={router} />
    </div>
  </React.StrictMode>
);