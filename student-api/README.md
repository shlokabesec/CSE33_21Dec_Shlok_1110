# Student Record Management API

Node.js, Express.js, MongoDB and Mongoose.

## Run
1. Start MongoDB on 127.0.0.1:27017
2. `npm install`
3. `npm start` (serves http://localhost:3000)

## Endpoints
| Method | URL | Success | Errors |
|---|---|---|---|
| POST | /students | 201 | 400 |
| GET | /students | 200 | 500 |
| PUT | /students/:id | 200 | 400, 404 |
| DELETE | /students/:id | 200 | 400, 404 |

## Test in Postman or Thunder Client
POST http://localhost:3000/students (Body > raw > JSON)

    { "name": "Aman Sharma", "age": 20, "course": "B.Tech", "branch": "CSE" }

GET http://localhost:3000/students (copy an `_id` from the result)

PUT http://localhost:3000/students/<_id>

    { "age": 21, "branch": "IT" }

DELETE http://localhost:3000/students/<_id>

## Error cases to check
- POST with a missing field: 400
- PUT or DELETE with `abc` as the ID: 400
- PUT or DELETE with `000000000000000000000000`: 404
