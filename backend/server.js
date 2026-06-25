const express = require("express");
const db = require("./db");

const app = express();

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});


const cors = require("cors");
const bcrypt = require("bcryptjs");



app.use(cors());
app.use(express.json());


/*

           POST /register 


app.post("/register", async (req, res) => {

  const {
    full_name,
    email,
    mobile,
    password,
  } = req.body;

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO users(full_name,email,mobile,password) VALUES(?,?,?,?)";

  db.query(
    sql,
    [
      full_name,
      email,
      mobile,
      hashedPassword,
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      res.json({
        success: true,
        message: "User Registered Successfully",
      });
    }
  );
});
*/

/* POST /login */

/*
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        message: "Login Successful",
        user: result[0],
      });
    } else {
      res.json({
        success: false,
        message: "Invalid Email or Password",
      });
    }
  });
});

*/

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});

