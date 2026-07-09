const express = require('express');
const router = express.Router();
const {
  loginOrRegister,
  googleLogin,
} = require("../controllers/authController");
const authLimiter = require('../middleware/rateLimiter');
const { validateAuth } = require("../validators/authValidator");
const validationMiddleware = require("../middleware/validationMiddleware");



// @route   POST /api/auth/login-or-register
// @desc    Handles secure account creation or cryptographically verified login
router.post("/login-or-register", authLimiter, validateAuth, validationMiddleware, loginOrRegister);
{/*}
router.post('/login-or-register', async (req, res) => {
  const { email, name, password, isRegistering } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    // 1. Look for the user in the database
    let user = await User.findOne({ email: email.toLowerCase().trim() });

    // --- CASE A: USER IS SIGNING UP ---
    if (isRegistering) {
      if (user) {
        return res.status(400).json({ error: "An account with this email already exists. Please log in instead." });
      }

      // Cryptographically hash the password before it touches the database
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      user = new User({
        email: email.toLowerCase().trim(),
        name: name || "Student",
        password: hashedPassword // Securely saved!
      });
      
      await user.save();
      console.log(`🆕 Secured user account created for: ${email}`);
    } 
    
    // --- CASE B: USER IS LOGGING IN ---
    else {
      if (!user) {
        return res.status(400).json({ error: "No account found with this email. Please sign up first." });
      }

      // Prevent crashes on older legacy records without a password hash
      if (!user.password) {
        return res.status(400).json({ 
          error: "This profile was created prior to the vault lock update. Please register a fresh account or contact support." 
        });
      }

      // Check if the entered password matches the encrypted database hash
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ error: "Invalid credentials. Access denied." });
      }
    }

    // 3. Generate a secure JWT Token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    // 4. Send back the secure session packet
    res.status(200).json({
      message: "Authentication successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
*/}

// @route   POST /api/auth/google-login
// @desc    Verifies Google frontend token and logs user in/registers them automatically
router.post("/google-login", authLimiter, googleLogin);
{/*}
router.post('/google-login', async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json({ error: "Google credential token is missing." });
  }

  try {
    // Decode the Google JWT payload (Google signs this token cryptographically)
    const base64Url = credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      Buffer.from(base64, 'base64')
        .toString()
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const googleUser = JSON.parse(jsonPayload);
    const { email, name, sub: googleId } = googleUser;

    // 1. Check if user already exists via email or googleId
    let user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      // 2. Auto-register them on the fly if it's their first time!
      user = new User({
        email: email.toLowerCase().trim(),
        name: name,
        password: await bcrypt.hash(Math.random().toString(36), 10), // Dummy password for safety schema
        googleId: googleId
      });
      await user.save();
      console.log(`🌐 New student auto-registered via Google: ${email}`);
    } else if (!user.googleId) {
      // Link Google ID to existing email account if they previously used password signup
      user.googleId = googleId;
      await user.save();
    }

    // 3. Issue our own system token for the app session
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(200).json({
      message: "Google authentication successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (err) {
    res.status(500).json({ error: "Google token validation failed: " + err.message });
  }
});
*/}

module.exports = router;