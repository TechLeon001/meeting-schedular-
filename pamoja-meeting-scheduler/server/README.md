# Pamoja Meeting Scheduler

## Overview
Pamoja Meeting Scheduler is a web application built using the MERN stack (MongoDB, Express, React, Node.js) that allows users to schedule meetings, manage notifications, and generate reports on past and upcoming meetings.

## Features
- **User Registration and Authentication**: Users can create accounts and log in to access the application.
- **Meeting Management**: Users can create, view, and manage meetings.
- **Notifications**: Automated notifications are sent to users regarding meeting updates.
- **Reporting**: Users can generate reports on scheduled meetings.
- **Meeting Status Tracking**: Users can track the status of their meetings (upcoming, ongoing, completed).

## Project Structure
```
pamoja-meeting-scheduler
├── client                # Client-side application
│   ├── src
│   ├── package.json
│   └── README.md
├── server                # Server-side application
│   ├── src
│   ├── package.json
│   └── README.md
└── README.md             # Overall project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the server directory and install dependencies:
   ```
   cd server
   npm install
   ```
3. Navigate to the client directory and install dependencies:
   ```
   cd ../client
   npm install
   ```
4. Set up the database configuration in `server/src/config/db.config.js`.
5. Start the server:
   ```
   cd ../server
   npm start
   ```
6. Start the client:
   ```
   cd ../client
   npm start
   ```

## Usage
- Access the application in your web browser at `http://localhost:3000`.
- Use the registration and login features to access the meeting scheduling functionalities.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.