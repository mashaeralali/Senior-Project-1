const express = require("express");
const session = require("express-session");
const passport = require("./passport");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();



// Must handle preflight OPTIONS for ALL routes
// app.options("/*", cors());

app.use(express.json());
app.use(cookieParser());

app.use(
  session({ secret: "secretkey", resave: false, saveUninitialized: true })
);

app.use(passport.initialize());
app.use(passport.session());


// Google Auth
app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => {
    res.redirect("http://localhost:5174/dashboard");
  }
);
app.post("/auth/signup", (req, res) => {
    console.log("Signup body:", req.body);
    res.json({ message: "Signup Successful" });
  });
  
// Normal login route
app.post("/auth/login", (req, res) => {
  res.send({ success: true });
});

app.get("/good",(req,res)=>{
    res.send("Good")
})

// Logout
app.get("/auth/logout", (req, res) => {
  req.logout(() => {
    req.session.destroy();
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

app.listen(5000, () => console.log("Server running at http://localhost:5000"));
