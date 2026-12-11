# Thirunelvely Muthumarri Amman Smart Temple Management System

This repository contains the server-side code for the Thirunelvely Muthumarri Amman AI-Based Smart Temple Management System. The system is designed to manage various aspects of temple operations, including user management, devotee management, donation management, event scheduling, inventory management, and AI-driven recommendations and forecasts.

## Features

- **User Management**: Admins can manage user accounts, including creating, updating, and deleting users.
- **Devotee Management**: Manage devotee records, including adding, editing, and deleting devotee information.
- **Donation Management**: Track and manage donations made to the temple.
- **Event Scheduling**: Schedule and manage temple events.
- **Inventory Management**: Keep track of temple inventory and resources.
- **AI Resource Recommendation**: Get AI-generated recommendations for resource allocation.
- **AI Donation Forecasting**: Forecast future donations using AI algorithms.
- **Reports**: Generate various reports related to temple management.
- **Dashboard**: A comprehensive dashboard providing an overview of temple activities and metrics.

## Getting Started

### Prerequisites

- Node.js
- TypeScript
- Prisma
- A database (e.g., PostgreSQL, MySQL)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd thirunelvely-muthumarri-amman-smart-temple-management-system
   ```

2. Navigate to the server directory:
   ```
   cd server
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Set up your environment variables by copying the example file:
   ```
   cp .env.example .env
   ```

5. Configure your database connection in the `.env` file.

6. Run the Prisma migrations to set up the database:
   ```
   npx prisma migrate dev
   ```

7. Seed the database with initial data (optional):
   ```
   npx prisma db seed
   ```

8. Start the server:
   ```
   npm run start
   ```

## API Documentation

Refer to the API documentation for details on the available endpoints and their usage.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.