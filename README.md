# Express MVC Server

This project is a basic server built with Node.js and Express.js.  
The server uses a modular MVC-style structure with separate routes and controllers.

## Technologies

- Node.js
- Express.js
- npm

The project follows the MVC pattern:

server.js starts the server
app.js configures Express, routes, and middlewares
routes/ contains route definitions
controllers/ contains route handlers
middlewares/ contains custom middleware functions

The server uses port 3000.
All responses are text-based.
The project uses MVC architecture.
Authentication and access control are basic examples and can be expanded in the future.
Middlewares are applied to improve request handling and basic security.

Steps

npm start

curl http://localhost:3000/

curl -H "Authorization: Bearer test-token" http://localhost:3000/users

curl -H "Authorization: Bearer test-token" http://localhost:3000/users/5

curl -X POST http://localhost:3000/users \
-H "Authorization: Bearer test-token" \
-H "Content-Type: application/json" \
-d "{\"username\":\"alex\",\"password\":\"123456\"}"

curl -X POST http://localhost:3000/users \
-H "Authorization: Bearer test-token" \
-H "Content-Type: application/json" \
-d "{\"username\":\"alex\"}"

curl -X PUT http://localhost:3000/users/5 \
-H "Authorization: Bearer test-token" \
-H "Content-Type: application/json" \
-d "{\"username\":\"alex\",\"password\":\"123456\"}"

curl -X DELETE -H "Authorization: Bearer test-token" http://localhost:3000/users/5

curl -H "x-access: admin" http://localhost:3000/articles

curl -H "x-access: admin" http://localhost:3000/articles/10

curl -X POST -H "x-access: admin" http://localhost:3000/articles

curl -X PUT -H "x-access: admin" http://localhost:3000/articles/10