const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require("bcryptjs");
const app = express();
const PORT = 3000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files

// ✅ MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Replace with your MySQL password
    database: 'checkout_db',
   
    
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('✅ Connected to MySQL');
});

// ✅ MULTER Configuration - Store images in 'uploads' folder
const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// ✅ Route: Upload Image
app.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded');
    }

    const { name, model, price } = req.body;
    const imagePath = `/uploads/${req.file.filename}`; // Store image path

    db.query('INSERT INTO images (name, model, price, image_path) VALUES (?, ?, ?, ?)', 
    [name || 'Unnamed Image', model || 'Unknown Model', price || 0, imagePath], (err, result) => {
        if (err) {
            console.error('Error saving image:', err);
            return res.status(500).send('Failed to save image');
        }
        res.redirect('/admingal.html'); // Redirect after upload
    });
});

// ✅ Route: Fetch All Images
app.get('/images', (req, res) => {
    const sql = 'SELECT * FROM images';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send('Error fetching images');
        res.json(results);
    });
});

// ✅ Route: Place an Order
app.post('/orders', (req, res) => {
    const { customerName, mobileNumber, name, model, price } = req.body;

    if (!customerName || !mobileNumber || !name || !model || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const sql = "INSERT INTO orders (customerName, mobileNumber, name, model, price) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [customerName, mobileNumber, name, model, price], (err) => {
        if (err) {
            console.error("Error inserting order:", err);
            return res.status(500).json({ message: "Error storing order" });
        }
        res.json({ message: "Order placed successfully!" });
    });
});

// ✅ Route: Fetch All Orders
app.get('/orders', (req, res) => {
    const sql = "SELECT * FROM orders";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching orders:", err);
            return res.status(500).json({ message: "Failed to fetch orders" });
        }
        res.json(results);
    });
});


// ✅ Home Route
app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

// ✅ Order Submission Route
app.post('/submit-order', (req, res) => {
    const { name, email, address, total } = req.body;

    const query = 'INSERT INTO orders (name, email, address, total) VALUES (?, ?, ?, ?)';
    db.query(query, [name, email, address, total], (err, result) => {
        if (err) {
            console.error('Error inserting order:', err);
            return res.status(500).json({ message: 'Failed to save order' });
        }
        console.log('✅ Order stored in database:', result);
        res.status(200).json({ message: 'Order successfully stored' });
    });
});

// ✅ Route to handle form submission
app.post('/submit', (req, res) => {
    const { name, mobile, address, service } = req.body;
    const sql = 'INSERT INTO requests (name, mobile, address, service) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, mobile, address, service], (err, result) => {
        if (err) throw err;
        res.send('Form submitted successfully!');
    });
});

// ✅ Dashboard Route
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// ✅ Get Orders Data (API)
app.get('/api/orders', (req, res) => {
    const sql = 'SELECT * FROM orders';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching orders:', err);
            return res.status(500).json({ message: 'Failed to fetch orders' });
        }
        res.json(results);
    });
});

// ✅ Get Requests Data (API)
app.get('/api/requests', (req, res) => {
    const sql = 'SELECT * FROM requests';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching requests:', err);
            return res.status(500).json({ message: 'Failed to fetch requests' });
        }
        res.json(results);
    });
});

app.post("/loginn", (req, res) => {
    const { username, password } = req.body;

    // ✅ Hardcoded Admin Credentials
    if (username === "admin" && password === "12345") {
        res.redirect("/admin.html"); // ✅ Redirect to admin panel
    } else {
        res.send("<script>alert('Invalid Credentials!'); window.location.href='/';</script>");
    }
});

// ✅ Serve Admin Page
app.get("/admin.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "admin.html"));
});


app.post('/submit-order', (req, res) => {
  const { name, email, address, total } = req.body;

  if (!name || !email || !address || !total) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = 'INSERT INTO customer_orders (name, email, address, total) VALUES (?, ?, ?, ?)';
  db.query(query, [name, email, address, total], (err, result) => {
    if (err) {
      console.error('Error inserting order:', err.stack);
      return res.status(500).json({ error: 'Failed to save order' });
    }
    console.log('Order stored in database:', result);
    res.status(200).json({ message: 'Order successfully stored' });
  });

  app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

});
app.get('/api/customer-orders', (req, res) => {
  const sql = 'SELECT * FROM customer_orders';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching customer orders:', err.stack);
      return res.status(500).json({ error: 'Failed to fetch orders' });
    }
    res.json(results);
  });
});


app.post('/complete-order', (req, res) => {
    const { name, email, products, total_price } = req.body;

    // Insert the order data into the `customer_details` table
    const query = `INSERT INTO customer_details (name, email, products, total_price) VALUES (?, ?, ?, ?)`;
    db.execute(query, [name, email, products, total_price], (err, result) => {
        if (err) {
            console.error('Error inserting order:', err);
            return res.status(500).json({ message: 'There was an error processing your order.' });
        }
        res.status(200).json({
            message: 'Order completed successfully!',
            orderId: result.insertId
        });
    });
});



// ✅ User Registration Route
app.post("/userregister", async (req, res) => {
    const { username, email, mobile, password } = req.body;

    if (!username || !email || !mobile || !password) {
        return res.status(400).json({ success: false, message: "All fields are required!" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = "INSERT INTO skyuser (username, email, mobile, password) VALUES (?, ?, ?, ?)";
        db.query(sql, [username, email, mobile, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(400).json({ success: false, message: "Email or Mobile already exists" });
                }
                console.error("Error inserting user: ", err);
                return res.status(500).json({ success: false, message: "Registration failed!" });
            }
            res.json({ success: true, message: "User registered successfully!", redirect: "index.html" });
        });
    } catch (error) {
        console.error("❌ Server error:", error);
        res.status(500).json({ success: false, message: "Server error!" });
    }
});

// ✅ User Login Route
app.post("/userlogin", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: "Username and Password are required!" });
    }

    const sql = "SELECT * FROM skyuser WHERE username = ?";
    db.query(sql, [username], async (err, results) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ success: false, message: "Server error!" });
        }

        if (results.length === 0) {
            return res.status(400).json({ success: false, message: "User not found!" });
        }

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Incorrect password!" });
        }

        res.json({ success: true, message: "Login successful!", redirect: "home.html" });
    });
});

// ✅ Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
