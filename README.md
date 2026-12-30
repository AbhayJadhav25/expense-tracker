# Full Stack Expense Tracker

A full-stack web application that allows users to manage their daily expenses, track spending and visualise category-wise expense distribution through an interactive dashboard.

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected application routes.

### Expense Management
- Add new expenses with category, amount and comments.
- View all expenses in a structured table.
- Edit existing expenses.
- Delete expenses with confirmation.
- Display the latest expenses first.
- Track expense creation and update timestamps.

### Dashboard and Visualisation
- Total expense calculation.
- Transaction count.
- Highest expense.
- Recent expense records.
- Interactive category-wise expense distribution pie chart.

### Security
- Passwords are stored as hashes.
- Protected API endpoints.
- Users can access and manage only their own expenses.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| Data Visualisation | Recharts |
| API Communication | Fetch API |

## Project Structure

```text
expense-tracker/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── setup.bat
├── README.md
└── .gitignore
```

*Update this structure to match the actual project.*

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Community Server
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd expense-tracker
```

### 2. Run the setup script

On Windows, execute:

```cmd
setup.bat
```

Alternatively, install dependencies manually:

```cmd
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
JWT_SECRET=your_secure_secret
```

Do not commit your actual `.env` file or expose secret values.

### 4. Start MongoDB

Ensure your local MongoDB service is running before starting the backend.

### 5. Start the backend

Open a terminal:

```cmd
cd backend
npm start
```

If your backend uses a different start script, use the command defined in its package.json.

### 6. Start the frontend

## Authentication Workflow
1. Signup validates the details and saves a hashed password.
2. Login verifies the password and returns a JWT valid for 1 day.
3. The frontend stores the token and sends it with protected requests.
4. Logout, or an expired token, returns the user to the login page.

## Expense Workflow
1. The user adds or edits an expense using the form.
2. The backend validates it and saves it to MongoDB.
3. Deleting asks for confirmation first.
4. The dashboard, table and chart reload after each change.

## Testing
With the backend running, open another terminal:

```cmd
cd backend
npm test
```

This runs API tests for authentication, CRUD, sorting, timestamps,
data isolation and summary totals. It creates two test users.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Expense Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/expenses` | Add an expense |
| GET | `/api/expenses` | Retrieve expenses |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses/summary` | Retrieve expense summary |

Protected endpoints require a valid JWT in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Testing

The application was tested for the following operations:

- User registration and login.
- Authentication and protected routes.
- Adding expenses.
- Viewing expense records.
- Editing expenses.
- Deleting expenses.
- Latest-first expense sorting.
- Dashboard calculations.
- Category-wise pie chart updates.
- User-specific expense access.

## Future Enhancements

- Monthly and yearly expense reports.
- Date-range filtering.
- Expense export to CSV or PDF.
- Budget management.
- Improved analytics and reporting.

## Author

Abhay Santosh Jadhav

GitHub: https://github.com/AbhayJadhav25/expense-tracker

---

Developed as a Full Stack Expense Tracker project to demonstrate frontend development, backend API development, database integration and authentication.