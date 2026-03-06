
# Project Setup Guide

This guide provides step-by-step instructions to set up and run the project, including downloading dependencies and running the Docker containers for a multi-service architecture.

## Project Components

1. **User Microservice**
    - A `.jar` file built with Java SDK 21.
    - Manages user-related operations (e.g., authentication, user profiles).
    - Runs in a dedicated Docker container.

2. **Device Microservice**
    - Another `.jar` file built with Java SDK 21.
    - Handles device-related operations (e.g., device management, status monitoring).
    - Runs in a separate Docker container.

3. **Monitor Microservice**
    - A `.jar` file built with Java SDK 21.
    - Stores the maximum hourly consumption for devices and listens to a RabbitMQ queue for sensor measurements.
    - Alerts users via WebSocket when a device exceeds its maximum hourly consumption.
    - Runs in a dedicated Docker container.

4. **RabbitMQ**
    - A message broker for communication between microservices (e.g., sending sensor measurements to the Monitor microservice).
    - Runs in a dedicated Docker container.

5. **Traefik**
    - A reverse proxy and load balancer for routing requests to the appropriate services.
    - Manages SSL certificates and ensures secure communication.
    - Runs in a dedicated Docker container.

6. **Chat Microservice**
    - A `.jar` file built for Java SDK 21.
    - Handles the websocket creation, connection and routing of the websockets needed for comunication between the admin and users.
    - Runs in a dedicated Docker container.

7. **Frontend**
    - A React-based web frontend built using Vite and the latest Node.js version.
    - Provides a user interface for interacting with the User and Device microservices.
    - Runs in a dedicated Docker container.

8. **User Database**
    - A MySQL database instance for storing user-related data.
    - Runs in a Docker container with persistent storage for data integrity.

9. **Device Database**
    - Another MySQL instance, dedicated to device-related data.
    - Runs in its own Docker container with persistent storage.

## Prerequisites

Before proceeding, ensure the following are installed on your Windows machine:

1. **Docker Desktop**
   - Download and install [Docker Desktop](https://www.docker.com/products/docker-desktop/).
   - Make sure Docker Desktop is running.

2. **Java Development Kit (JDK) 21**
   - Download and install JDK 21 from [Oracle's JDK 21 page](https://www.oracle.com/java/technologies/downloads/).
   - After installation, set up the `JAVA_HOME` environment variable:
     1. Open the Start Menu, search for "Environment Variables," and open it.
     2. Under "System variables," click "New" and add:
        - **Variable name**: `JAVA_HOME`
        - **Variable value**: Path to the Java JDK 21 installation directory (e.g., `C:\Program Files\Java\jdk-21`).
     3. Add `JAVA_HOME\bin` to your system PATH.

3. **Node.js (Latest Version)**
   - Download and install Node.js from [Node.js](https://nodejs.org/).
   - Verify installation:
     ```bash
     node -v
     npm -v
     ```

4. **Git**
   - Download and install Git from [Git](https://git-scm.com/downloads) if you haven't already.

## Cloning the Repository

1. Open Command Prompt (CMD) and navigate to the directory where you want to store the project.

2. Clone the repository:
   ```bash
   git clone https://gitlab.com/to6261342/ds2024_30645_opruta_george_assignment_1.git

## After Successfully Cloning The Repository

1. Open Command Prompt (CMD) and navigate to the directory where you want to store the project.

2. Clone the repository:
   ```bash
   git clone https://gitlab.com/to6261342/ds2024_30645_opruta_george_assignment_1.git

3. Run a terminal in this directory, ensure Docker Desktop is running, and execute:
    ```bash
    docker-compose up --build

## Creating an Admin User after fresh installation

1. Open Postman or a similar API testing tool.

2. Send a POST request to the following URL:
    ```bash
    http://localhost:8080/api/users/sudocreate
    
3. In the request, set the body to "raw" with the following JSON format:
    ```JSON
    {
        "name": "Admin Name",
        "username": "admin_username",
        "password": "admin_password",
        "role": "admin"
    }
4. Replace "Admin Name", "admin_username", and "admin_password" with your desired values for the admin account. This will create an admin user for managing access to the application.

5. The simulation of the sensor data is executed through a local Java application, which emulates sensor behavior and sends real-time measurements to the system for processing. The behavior is achieved by parsing a .csv file containing the measuurements of the device that are sent via a JSON body to the rabbitMq queue.

6. Soon the user page will be notified by the monitor microservice through a websocket that the device exceeded it's maximum hourly consumption.

## Using Chats

1. After completing the steps 1 - 4 from the above section the app is now ready to initiate chat sessions between an admin and multiple users.

2. The client can connect as an admin and press the Chat button from the UI, sending him to the admin chat page.

2. 1. Here the admin will se all the possible users that he can chat to. 
2. 2. Each box corresponds to a user and sending a message will result in sending it to the selected user.

3. Connecting as a normal user the client will see an additional Chat button. By pressing the button they are redirected to the user chat page.

3. 1. From the user chat page they can chat with the admin and their message will appear in the admin chat page.