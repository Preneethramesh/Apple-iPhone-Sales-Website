Here’s a complete README file for an **Apple iPhone Sales Website** built using **Node.js**:

---

# Apple iPhone Sales Website

## Overview

This project is a simple e-commerce website designed to sell Apple iPhones. The website allows users to browse various models of iPhones, view product details, add items to their cart, and make a purchase. The back-end is built with **Node.js** and **Express.js**, while the front-end uses **HTML**, **CSS**, and **JavaScript**.

## Features

- **Product Listing**: Display all available iPhone models with details like price, description, and specifications.
- **Product Detail Page**: Show detailed information about each iPhone model.
- **Add to Cart**: Allow users to add iPhones to their shopping cart.
- **Checkout Process**: Users can proceed to checkout, enter shipping details, and place orders.
- **Admin Panel**: Admins can add, remove, and update products, as well as manage orders.

## Requirements

### Software Dependencies

- **Node.js** (>= v14.0.0)
- **Express.js** for handling server routes
- **MongoDB** for storing product and order data
- **EJS** (Embedded JavaScript templating engine)
- **Body-Parser** to parse incoming request bodies
- **Mongoose** to interact with MongoDB
- **dotenv** to manage environment variables

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/apple-iphone-sales-website.git
   cd apple-iphone-sales-website
   ```

2. Install required dependencies:
   ```bash
   npm install
   ```

3. Set up your MongoDB database and add the connection details in the `.env` file:
   ```plaintext
   MONGODB_URI=mongodb://localhost:27017/iphone-sales
   PORT=3000
   ```

4. Start the server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`.

## Project Structure

```
apple-iphone-sales-website/
├── public/                      # Static files (CSS, JS, Images)
│   ├── css/
│   ├── js/
│   └── images/
├── views/                       # EJS templates
│   ├── home.ejs
│   ├── product.ejs
│   ├── cart.ejs
│   └── checkout.ejs
├── models/                      # Mongoose models
│   ├── product.js
│   └── order.js
├── routes/                      # Express route handlers
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
├── .env                         # Environment variables
├── app.js                       # Main entry point
├── package.json                 # NPM dependencies and scripts
└── README.md                    # Project documentation
```

## Setup & Configuration

1. **MongoDB Setup**:
   - Make sure MongoDB is running on your machine, or you can use a cloud database (e.g., MongoDB Atlas).
   - The database will be created automatically when the application starts if it doesn't already exist.

2. **Environment Variables**:
   - Create a `.env` file in the root directory of your project.
   - Add the following:
     ```plaintext
     MONGODB_URI=mongodb://localhost:27017/iphone-sales
     PORT=3000
     ```

3. **Admin Login** (Optional):
   - The admin panel can be accessed via `http://localhost:3000/admin`.
   - You'll need to implement an authentication mechanism (e.g., using **Passport.js** or a simple session-based authentication) for the admin panel.

## Routes

### 1. **Home Page (`GET /`)**

The home page displays a list of available iPhones.

```js
// routes/productRoutes.js
router.get('/', (req, res) => {
  Product.find({}, (err, products) => {
    if (err) {
      return res.status(500).send('Error fetching products');
    }
    res.render('home', { products });
  });
});
```

### 2. **Product Details (`GET /product/:id`)**

Displays detailed information for a specific iPhone model.

```js
// routes/productRoutes.js
router.get('/product/:id', (req, res) => {
  const { id } = req.params;
  Product.findById(id, (err, product) => {
    if (err || !product) {
      return res.status(404).send('Product not found');
    }
    res.render('product', { product });
  });
});
```

### 3. **Add to Cart (`POST /cart/add/:id`)**

Adds a product to the shopping cart.

```js
// routes/cartRoutes.js
router.post('/cart/add/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  // Logic to add product to cart in session
  req.session.cart = req.session.cart || [];
  req.session.cart.push({ id, quantity });
  res.redirect('/cart');
});
```

### 4. **Cart Page (`GET /cart`)**

Displays all items added to the shopping cart.

```js
// routes/cartRoutes.js
router.get('/cart', (req, res) => {
  const cart = req.session.cart || [];
  res.render('cart', { cart });
});
```

### 5. **Checkout (`GET /checkout`)**

Allows users to enter shipping details and complete the purchase.

```js
// routes/orderRoutes.js
router.get('/checkout', (req, res) => {
  const cart = req.session.cart || [];
  if (cart.length === 0) {
    return res.redirect('/');
  }
  res.render('checkout', { cart });
});
```

### 6. **Admin Panel (`GET /admin`)**

Admin can manage products and orders. Requires authentication.

```js
// routes/adminRoutes.js
router.get('/admin', (req, res) => {
  // Admin logic
  res.render('admin');
});
```

## Database Models

### 1. **Product Model (`models/product.js`)**

Defines the structure of a product in the database.

```js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  stock: Number
});

module.exports = mongoose.model('Product', productSchema);
```

### 2. **Order Model (`models/order.js`)**

Defines the structure of an order placed by a customer.

```js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: String,
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    quantity: Number
  }],
  totalAmount: Number,
  shippingAddress: String,
  status: { type: String, default: 'Pending' }
});

module.exports = mongoose.model('Order', orderSchema);
```

## Admin Features

- **Add Product**: Admins can add new iPhone models by entering product details.
- **Update Product**: Admins can update the price, description, or stock of existing products.
- **Delete Product**: Admins can delete iPhone models from the product list.
- **Manage Orders**: Admins can view and manage orders.

## Conclusion

This Apple iPhone Sales Website is a basic yet functional e-commerce platform built with Node.js and Express.js. You can further enhance the website by adding features like user authentication, payment integration (e.g., Stripe, PayPal), and more advanced admin management.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

This README provides a clear structure and guide for building and deploying an iPhone sales website using Node.js, Express.js, and MongoDB. Feel free to modify and expand based on your specific requirements.
