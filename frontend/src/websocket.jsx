import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const SOCKET_URL = "http://monitorservice.localhost:81/ws"; // Replace with your backend URL and port

const createWebSocketConnection = (onMessage,userid) => {
  const client = new Client({
    webSocketFactory: () => new SockJS(SOCKET_URL), // SockJS client
    reconnectDelay: 5000, // Reconnect every 5 seconds if disconnected
    debug: (str) => console.log(str),
    onConnect: () => {
      console.log("Connected to WebSocket---->"+userid);
      client.subscribe("/topic/reply/"+userid, (message) => {
        
        onMessage(message.body);
      });
    },
    onStompError: (frame) => {
      console.error("STOMP Error:", frame.headers["message"], frame.body);
    },
  });

  client.activate(); // Connect to the WebSocket server

  return client;
};

export default createWebSocketConnection;
