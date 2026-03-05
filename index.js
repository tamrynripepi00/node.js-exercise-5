import express from "express"
import mysql from "mysql2"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT || 3000

const app = express()
app.use(cors())
app.use(express.json())

// DATABASE CONNECTION POOL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

/* =========================
        PRODUCTS ROUTES
========================= */

// Get all products
app.get("/products", (req, res) => {
    pool.query("SELECT * FROM products", (err, result) => {
        if (err) res.send(err)
        else res.json(result)
    })
})

// Get single product
app.get("/products/:id", (req, res) => {
    pool.query("SELECT * FROM products WHERE product_id = ?", [req.params.id], (err, result) => {
        if (err) res.send(err)
        else res.json(result)
    })
})

// Create product
app.post("/products", (req, res) => {
    const { name, price, quantity } = req.body
    pool.query(
        "INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)",
        [name, price, quantity],
        (err, result) => {
            if (err) res.send(err)
            else res.json("Product added successfully")
        }
    )
})

// Delete product
app.delete("/products/:id", (req, res) => {
    pool.query("DELETE FROM products WHERE product_id = ?", [req.params.id], (err, result) => {
        if (err) res.send(err)
        else res.json("Product deleted")
    })
})

// PATCH product (update)
app.patch("/products/:id", (req, res) => {
    const fields = req.body // e.g., { name: "New Name", price: 1500 }
    const id = req.params.id

    const setString = Object.keys(fields).map(key => `${key}=?`).join(", ")
    const values = [...Object.values(fields), id]

    const sql = `UPDATE products SET ${setString} WHERE product_id=?`

    pool.query(sql, values, (err, result) => {
        if (err) res.send(err)
        else res.json("Product updated")
    })
})

/* =========================
        USERS ROUTES
========================= */

// Get all users
app.get("/users", (req, res) => {
    pool.query("SELECT * FROM users", (err, result) => {
        if (err) res.send(err)
        else res.json(result)
    })
})

// Get single user
app.get("/users/:id", (req, res) => {
    pool.query("SELECT * FROM users WHERE user_id = ?", [req.params.id], (err, result) => {
        if (err) res.send(err)
        else res.json(result)
    })
})

// Create user
app.post("/users", (req, res) => {
    const { name, email, password } = req.body
    pool.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
        (err, result) => {
            if (err) res.send(err)
            else res.json("User added")
        }
    )
})

// Delete user
app.delete("/users/:id", (req, res) => {
    pool.query("DELETE FROM users WHERE user_id = ?", [req.params.id], (err, result) => {
        if (err) res.send(err)
        else res.json("User deleted")
    })
})

// PATCH user (update)
app.patch("/users/:id", (req, res) => {
    const fields = req.body // e.g., { name: "New Name", email: "new@gmail.com" }
    const id = req.params.id

    const setString = Object.keys(fields).map(key => `${key}=?`).join(", ")
    const values = [...Object.values(fields), id]

    const sql = `UPDATE users SET ${setString} WHERE user_id=?`

    pool.query(sql, values, (err, result) => {
        if (err) res.send(err)
        else res.json("User updated")
    })
})

// START SERVER
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})