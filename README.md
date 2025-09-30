# Express Backend with MongoDB Authentication

A production-ready Express.js backend with MongoDB database and complete authentication system.

## Features

- 🔐 Complete JWT-based authentication
- 👤 User registration and login
- 🔒 Password reset functionality
- 🛡️ Role-based access control (User/Admin)
- 🚀 Production-ready security middleware
- 📊 Request logging and monitoring
- ✅ Input validation and sanitization
- 🧪 Comprehensive test suite
- 📝 API documentation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Jest** - Testing framework
- **ESLint** - Code linting

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp env.example .env
```

3. Update `.env` with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/assistant-full
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

4. Start the server:

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication Routes

| Method | Endpoint                         | Description         | Access  |
| ------ | -------------------------------- | ------------------- | ------- |
| POST   | `/api/auth/register`             | Register new user   | Public  |
| POST   | `/api/auth/login`                | Login user          | Public  |
| GET    | `/api/auth/me`                   | Get current user    | Private |
| GET    | `/api/auth/logout`               | Logout user         | Private |
| PUT    | `/api/auth/updatedetails`        | Update user details | Private |
| PUT    | `/api/auth/updatepassword`       | Update password     | Private |
| POST   | `/api/auth/forgotpassword`       | Forgot password     | Public  |
| PUT    | `/api/auth/resetpassword/:token` | Reset password      | Public  |

### User Management Routes (Admin Only)

| Method | Endpoint                    | Description     | Access |
| ------ | --------------------------- | --------------- | ------ |
| GET    | `/api/users`                | Get all users   | Admin  |
| GET    | `/api/users/:id`            | Get single user | Admin  |
| POST   | `/api/users`                | Create user     | Admin  |
| PUT    | `/api/users/:id`            | Update user     | Admin  |
| DELETE | `/api/users/:id`            | Delete user     | Admin  |
| PUT    | `/api/users/:id/activate`   | Activate user   | Admin  |
| PUT    | `/api/users/:id/deactivate` | Deactivate user | Admin  |

## Security Features

- **Helmet.js** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Request throttling
- **Input Validation** - Data sanitization
- **XSS Protection** - Cross-site scripting prevention
- **MongoDB Injection** - NoSQL injection prevention
- **Password Hashing** - bcrypt encryption
- **JWT Tokens** - Secure authentication

## Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors

## Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.js        # Main server file
├── tests/               # Test files
├── logs/                # Log files
└── package.json
```

## Environment Variables

| Variable    | Description               | Default                                  |
| ----------- | ------------------------- | ---------------------------------------- |
| NODE_ENV    | Environment               | development                              |
| PORT        | Server port               | 5000                                     |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/assistant-full |
| JWT_SECRET  | JWT secret key            | -                                        |
| JWT_EXPIRE  | JWT expiration time       | 7d                                       |
| CORS_ORIGIN | Allowed CORS origin       | http://localhost:3000                    |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Run the test suite
6. Submit a pull request

## License

ISC
