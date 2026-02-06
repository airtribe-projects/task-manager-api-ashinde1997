# Task Manager API

A simple RESTful API for managing tasks, built with Express.js. This project supports CRUD operations and includes automated tests.

## Features
- Create, read, update, and delete tasks
- Data stored in `task.json`
- Swagger documentation available at `/api-docs`
- Logging middleware
- Automated tests using Tap and Supertest

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Clone the repository:
   ```sh
   git clone https://github.com/airtribe-projects/task-manager-api-ashinde1997.git
   cd task-manager-api-ashinde1997-master
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Environment Variables
1. Copy the example environment file and rename it to `.env`:
   ```sh
   cp .env.example .env
   ```
2. Edit the `.env` file if you want to change the default port or add other environment variables. Example:
   ```env
   PORT=3000
   ```

### Running the Server
```sh
npm start
```
The server will run on `http://localhost:3000` by default (or the port set in your `.env`).

### API Documentation
Visit `http://localhost:3000/api-docs` for Swagger UI.

### Running Tests
```sh
npm run test
```

## Project Structure
- `app.js`: Main application file
- `models/`: Task data logic
- `controllers/`: Request handlers
- `routes/`: API routes
- `middlewares/`: Logger
- `swagger/`: API documentation
- `test/`: Automated tests

## License
MIT
