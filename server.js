const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const DiscordStrategy = require('passport-discord').Strategy;
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// მონაცემთა ბაზის იმიტაცია
let users = [];

// server.js ფაილში
passport.use(new GoogleStrategy({
    clientID: "1092193045783-ua4quj5on1ir054o91kqvjkija5va1kk.apps.googleusercontent.com", // აქ ჩაწერე
    clientSecret: "აქ_უნდა_ჩაწერო_CLIENT_SECRET", // ესეც Google-შივე აიღე
    callbackURL: "https://შენი-სერვერი.onrender.com/auth/google/callback"
  }, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}));
// ენდპოინტები
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('https://your-frontend-site.netlify.app/dashboard')
);

// ჩვეულებრივი რეგისტრაცია (სახელით)
app.post('/register', (req, res) => {
    const { username, email, password } = req.body;
    users.push({ username, email, password });
    res.json({ message: `მოგესალმებით ${username}! რეგისტრაცია წარმატებულია.` });
});

app.listen(5000, () => console.log("Server running on port 5000"));