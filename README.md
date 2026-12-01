# Web-lab-8

## Description
A REST API built using Node.js and Express.
The API manages a collection of books.

## Installation
npm install

## Run the server
node server.js
Server runs on port 5000.

## API Documentation
### 1. Get All Books
GET /books
Returns all available books.

### 2. Get Book by ID
GET /books/:id
Returns a specific book based on its ID.
Success: 200 OK
Error: 404 Not Found
Response:
"Book not found"