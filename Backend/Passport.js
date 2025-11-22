const GoogleStrategy = require("passport-google-oauth20").Strategy;
const passport = require("passport");
const db = require("./config/db");

passport.use(
  new GoogleStrategy(
    {
      clientID: "YOUR_GOOGLE_CLIENT_ID",
      clientSecret: "YOUR_GOOGLE_CLIENT_SECRET",
      callbackURL: "http://localhost:5000/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      const email = profile.emails[0].value;

      db.query("SELECT * FROM users WHERE email=?", [email], (err, rows) => {
        if (!rows.length) {
          db.query(
            "INSERT INTO users (name, email, googleId) VALUES (?, ?, ?)",
            [profile.displayName, email, profile.id]
          );
        }
        return done(null, profile);
      });
    }
  )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;
