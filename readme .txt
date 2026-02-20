Here's the updated `README.md` file with an added example for **User Registration** and information about running the server using `server.js`:

---

# Checkout System - Express & MySQL

This is a simple checkout system built using **Node.js** (with **Express** framework) and **MySQL**. It includes functionalities for image uploads, placing orders, viewing orders, user registration/login, and managing customer orders.

### Features:
- Upload and store images
- View and manage images and orders
- User registration and login
- Admin dashboard with credentials
- Customer orders management

---

## Table of Contents
1. [Installation](#installation)
2. [Database Setup](#database-setup)
3. [API Endpoints](#api-endpoints)
4. [Admin Login Credentials](#admin-login-credentials)
5. [User Registration and Login](#user-registration-and-login)
6. [Running the Application](#running-the-application)
7. [Example for User Login](#example-for-user-login)
8. [Example for User Registration](#example-for-user-registration)

---

## Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/your-repo/checkout-system.git
    ```

2. Navigate to the project directory:

    ```bash
    cd checkout-system
    ```

3. Install dependencies:

    ```bash
    npm install
    ```

4. Make sure you have MySQL installed and running.

---

## Database Setup

### 1. Create the database `checkout_db`:

   You can create the database by running:

    ```sql
    CREATE DATABASE checkout_db;
    ```

### 2. Create tables in `checkout_db`:

Run the following SQL queries to create the required tables:

#### Table: `images`

```sql
CREATE TABLE images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    model VARCHAR(255),
    price DECIMAL(10, 2),
    image_path VARCHAR(255)
);
```

#### Table: `orders`

```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customerName VARCHAR(255),
    mobileNumber VARCHAR(255),
    name VARCHAR(255),
    model VARCHAR(255),
    price DECIMAL(10, 2)
);
```

#### Table: `requests`

```sql
CREATE TABLE requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    mobile VARCHAR(255),
    address TEXT,
    service VARCHAR(255)
);
```

#### Table: `skyuser`

```sql
CREATE TABLE skyuser (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE,
    email VARCHAR(255) UNIQUE,
    mobile VARCHAR(255),
    password VARCHAR(255)
);
```

#### Table: `customer_orders`

```sql
CREATE TABLE customer_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    address TEXT,
    total DECIMAL(10, 2)
);
```

#### Table: `customer_details`

```sql
CREATE TABLE customer_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    products TEXT,
    total_price DECIMAL(10, 2)
);
```

---

## API Endpoints

### 1. Image Upload:

- **POST** `/upload`: Upload an image along with the product details (`name`, `model`, `price`).

### 2. Get All Images:

- **GET** `/images`: Get a list of all uploaded images.

### 3. Place an Order:

- **POST** `/orders`: Place an order by providing `customerName`, `mobileNumber`, `name`, `model`, `price`.

### 4. Get All Orders:

- **GET** `/orders`: Get a list of all orders placed.

### 5. Submit Customer Order:

- **POST** `/submit-order`: Submit customer order with fields `name`, `email`, `address`, `total`.

### 6. User Registration:

- **POST** `/userregister`: Register a new user by providing `username`, `email`, `mobile`, and `password`.

### 7. User Login:

- **POST** `/userlogin`: Login for registered users with `username` and `password`.

### 8. Admin Login:

- **POST** `/loginn`: Admin login with hardcoded credentials (`username = admin`, `password = 12345`).

---

## Admin Login Credentials

For admin access, use the following credentials:

- **Username:** admin
- **Password:** 12345

Once logged in, the admin will be redirected to the **admin panel** where they can manage images, orders, and customer data.

---

## User Registration and Login

### User Registration:

Users can register by sending a **POST** request to `/userregister` with the following fields:

- `username` (required)
- `email` (required)
- `mobile` (required)
- `password` (required)

The password will be hashed and stored securely in the database.

### User Login:

Users can login by sending a **POST** request to `/userlogin` with the following fields:

- `username` (required)
- `password` (required)

The password will be checked against the hashed password in the database. On successful login, users are redirected to the `home.html` page.

---

## Example for User Login

Here's an example of how to send a **POST** request for user login:

### Request:

```bash
POST http://localhost:3000/userlogin
Content-Type: application/json

{
    "username": "john_doe",
    "password": "johnpassword"
}
```

### Response:

- On successful login:

```json
{
    "success": true,
    "message": "Login successful!",
    "redirect": "home.html"
}
```

- On failed login (incorrect password):

```json
{
    "success": false,
    "message": "Incorrect password!"
}
```

- On failed login (user not found):

```json
{
    "success": false,
    "message": "User not found!"
}
```

---

## Example for User Registration

Here's an example of how to send a **POST** request for user registration:

### Request:

```bash
POST http://localhost:3000/userregister
Content-Type: application/json

{
    "username": "john_doe",
    "email": "john_doe@example.com",
    "mobile": "1234567890",
    "password": "johnpassword"
}
```

### Response:

- On successful registration:

```json
{
    "success": true,
    "message": "User registration successful!"
}
```

- On failed registration (username already exists):

```json
{
    "success": false,
    "message": "Username already exists!"
}
```

- On failed registration (missing required fields):

```json
{
    "success": false,
    "message": "All fields are required!"
}
```

---

## Running the Application

1. Ensure your MySQL server is running, and the database and tables are set up as described.
2. In your terminal, run the following command to start the application:

    ```bash
    node server.js
    ```

3. The application will be available at `http://localhost:3000`.

---

## Directory Structure

```
checkout-system/
├── public/
│   ├── uploads/               # Folder to store uploaded images
│   ├── home.html              # Home page
│   ├── admin.html             # Admin panel
│   ├── dashboard.html         # Dashboard
│   └── ...                    # Other public files
├── node_modules/
├── server.js                  # Main server file
├── package.json
└── README.md                  # This file
```

---

## Troubleshooting

- Ensure your MySQL service is running and the credentials are correct in the database connection.
- If you face any issues related to file uploads, ensure that the `uploads` folder exists and has proper permissions.

---

Enjoy using the checkout system! If you encounter any issues, feel free to open an issue or pull request.

---

This version of the `README.md` provides clear examples for both user login and registration and adds instructions on running the server using `server.js`.

to run the file node server.js