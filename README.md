# Thirunelvely Muthumarri Amman AI-Based Smart Temple Management System

## Overview
The Thirunelvely Muthumarri Amman AI-Based Smart Temple Management System is a comprehensive web-based application designed to streamline the management of temple activities. This system incorporates various features to enhance user experience and operational efficiency.

## Features
- **User Management**: Admins can manage user accounts, including creation, editing, and deletion of users.
- **Devotee Management**: Manage devotee records, allowing for easy addition, modification, and removal of devotees.
- **Donation Management**: Track and manage donations, including donor information and donation history.
- **Event Scheduling**: Schedule and manage temple events, ensuring proper organization and communication.
- **Inventory Management**: Keep track of temple inventory, including resources and supplies.
- **AI Resource Recommendation**: Utilize AI to provide recommendations for resource allocation and management.
- **AI Donation Forecasting**: Predict future donation trends using AI algorithms to assist in financial planning.
- **Reports**: Generate various reports related to temple activities, donations, and events for better insights.
- **Dashboard**: A centralized dashboard providing an overview of key metrics and activities within the temple.

## Technology Stack
- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: Prisma with a relational database (e.g., PostgreSQL)
- **State Management**: Redux for managing application state
- **Styling**: CSS for styling components

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd thirunelvely-muthumarri-amman-smart-temple-management-system
   ```
3. Install dependencies for both client and server:
   ```
   cd client && npm install
   cd ../server && npm install
   ```
4. Set up environment variables by copying the example files:
   ```
   cp .env.example .env
   ```
5. Run the application:
   - For the client:
     ```
     cd client
     npm run dev
     ```
   - For the server:
     ```
     cd server
     npm run start
     ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.