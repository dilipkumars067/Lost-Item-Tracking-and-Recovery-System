const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");

const app = express();

app.use(cors());

app.use(
  bodyParser.json({
    limit: "50mb",
  })
);

app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "projectDB",  
    port: process.env.DB_PORT || 3306,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : undefined,
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

// REGISTER
app.post("/register", async (req, res) => {
  const { name, phone, email, password } = req.body;

  const checkSql =
    "SELECT * FROM users WHERE email=?";

  db.query(checkSql, [email], async (err, result) => {
    if (err) {
      return res.send("Error");
    }

    if (result.length > 0) {
      return res.send("User Exists");
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const sql = `
      INSERT INTO users
      (name,email,phone,password)
      VALUES(?,?,?,?)
    `;

    db.query(
      sql,
      [
        name,
        email,
        phone,
        hashedPassword,
      ],
      (err) => {
        if (err) {
          console.log(err);
          res.send("Error");
        } else {
          res.send("Register Success");
        }
      }
    );
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(sql, [email], async (err, result) => {
    if (err) {
      return res.send("Error");
    }

    if (result.length === 0) {
      return res.send(
        "Invalid Email or Password"
      );
    }

    const user = result[0];

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (match) {
      res.send("Login Success");
    } else {
      res.send(
        "Invalid Email or Password"
      );
    }
  });
});

// ADD POST
app.post("/post-item", (req, res) => {
  const {
    title,
    category,
    description,
    image,
    location,
    contact,
    user_email,
  } = req.body;

  const sql = `
  INSERT INTO posts
  (
    title,
    category,
    description,
    image,
    location,
    contact,
    status,
    user_email
  )
  VALUES(?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      category,
      description,
      image,
      location,
      contact,
      "Available",
      user_email,
    ],
    (err) => {
      if (err) {
        console.log(err);
        res.send("Error");
      } else {
        res.send("Posted");
      }
    }
  );
});

// GET ALL POSTS
app.get("/posts", (req, res) => {
  const sql =
    "SELECT * FROM posts ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});

// MY POSTS
app.get("/myposts/:email", (req, res) => {
  const email = req.params.email;

  const sql =
    "SELECT * FROM posts WHERE user_email=? ORDER BY id DESC";

  db.query(sql, [email], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});

// DELETE POST
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  const sql =
    "DELETE FROM posts WHERE id=?";

  db.query(sql, [id], (err) => {
    if (err) {
      res.send("Error");
    } else {
      res.send("Deleted");
    }
  });
});

// CLAIM POST
app.put("/claim/:id", (req, res) => {
  const id = req.params.id;

  const sql =
    "UPDATE posts SET status='Claimed' WHERE id=?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log(err);
      res.send("Error");
    } else {
      res.send("Claimed");
    }
  });
});

// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(
    `Server Running on Port ${PORT}`
  );
});
