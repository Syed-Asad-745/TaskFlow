# TaskFlow Architecture

## Architecture Style

TaskFlow follows a client-server architecture
with a relational database.

## Application Layers

### 1. Frontend

React provides the user interface and communicates
with the backend through HTTP requests.

### 2. Backend

Node.js and Express handle API requests,
business logic, validation and authorization.

### 3. Database

PostgreSQL provides persistent relational data
storage.

## Communication Flow

1. User interacts with the React frontend.
2. Frontend sends an HTTP request to the backend.
3. Backend validates and processes the request.
4. Backend communicates with PostgreSQL when needed.
5. Database returns the query result.
6. Backend sends an HTTP response.
7. Frontend updates the interface.

## Repository Structure

- client/ - Frontend application.
- server/ - Backend application.
- docs/ - Technical documentation.
