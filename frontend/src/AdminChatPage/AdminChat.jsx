import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';

// Update the WebSocket URL to use the correct backend endpoint
const SOCKET_URL = "http://chatmicroservice.localhost:81/ws";

// API Base URL for the users microservice
const api = axios.create({
  baseURL: 'http://usersservice.localhost:81/api',
});

const AdminChat = () => {
  const [users, setUsers] = useState([]); 
  const [chatHistory, setChatHistory] = useState({}); 
  const [messageInput, setMessageInput] = useState(''); 
  const [client, setClient] = useState(null); 

  useEffect(() => {
    
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users/getAll',{headers: {
          Authorization: `Bearer ${sessionStorage.getItem("authToken")}`,
        },});
        setUsers(response.data || []);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();

    
    const socket = new SockJS(SOCKET_URL); 
    const stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => console.log(str), 
      onConnect: () => {
        console.log('Connected to WebSocket');
        
        
        stompClient.subscribe('/user/admin/queue/messages', (message) => {
          const { senderId, content } = JSON.parse(message.body);
          
          
          setChatHistory((prev) => ({
            ...prev,
            [senderId]: [...(prev[senderId] || []), { sender: 'user', content }],
          }));
        });
      },
      onDisconnect: () => {
        console.log('Disconnected from WebSocket');
      },
      reconnectDelay: 5000, 
    });

    stompClient.activate(); 
    setClient(stompClient); 

   
    return () => {
      stompClient.deactivate();
    };
  }, []);

  
  const sendMessage = (userId) => {
    if (!messageInput.trim()) return; 

    
    setChatHistory((prev) => ({
      ...prev,
      [userId]: [...(prev[userId] || []), { sender: 'admin', content: messageInput }],
    }));

    // Publish the message to the WebSocket
    if (client) {
      client.publish({
        destination: `/app/sendToUser/${userId}`, // Match backend's mapping for admin-to-user messages
        body: JSON.stringify({ senderId: 'admin', content: messageInput }),
      });
    }

    setMessageInput(''); 
  };

  return (
    <div className="container-fluid p-4">
      <h2 className="text-center mb-4">Admin Chat</h2>
      <div className="row">
        {users.map((user) => (
          <div key={user.id} className="col-md-4 mb-4">
            <div className="card">
              <div className="card-header text-center">
                <h5>{user.name} / {user.username}</h5>
              </div>
              <div className="card-body">
                {/* Chat box to display messages */}
                <div className="chat-box mb-3" style={{ maxHeight: '200px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px' }}>
                  {chatHistory[user.id]?.map((msg, index) => (
                    <div key={index} className={msg.sender === 'admin' ? 'text-right' : 'text-left'}>
                      <strong>{msg.sender === 'admin' ? 'You' : user.name}: </strong>
                      <span>{msg.content}</span>
                    </div>
                  )) || <p className="text-muted">No messages yet</p>}
                </div>
                {/* Message input and send button */}
                <textarea
                  className="form-control mb-3"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type your message..."
                  rows="2"
                ></textarea>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => sendMessage(user.id)}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminChat;