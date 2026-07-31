import User from "../Modules/user.js"
import { setUser } from "../Service/auth.js";
import bcrypt from "bcrypt";

async function UserSignup(req, res) {
    const { UserName, email, Password } = req.body;

    if (!UserName || !email || !Password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        // Check if user already exists (case-insensitive email)
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ error: "Email already exists" });
        }

        // Hash the password with bcrypt
        const hashedPassword = await bcrypt.hash(Password, 10);
        
        const createdUser = await User.create({ 
            UserName, 
            email: email.toLowerCase(), 
            password: hashedPassword 
        });
        return res.status(201).json({
            message: "User created successfully",
            user: { id: createdUser._id, UserName: createdUser.UserName, email: createdUser.email },
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ error: "Email already exists" });
        }
        return res.status(500).json({ error: err.message });
    }
}

async function UserLogin(req,res) {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    try {
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Handle both hashed and plain text passwords for backward compatibility
        let isPasswordValid = false;
        if (user.password.startsWith('$2')) {
            // Password is hashed with bcrypt
            isPasswordValid = await bcrypt.compare(password, user.password);
        } else {
            // Plain text password (for backward compatibility)
            isPasswordValid = (password === user.password);
        }
        
        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = setUser(user);
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.json({
            success: true,
            message: "Login successful",
            user: { id: user._id, UserName: user.UserName, email: user.email },
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}

export {UserSignup,UserLogin}
