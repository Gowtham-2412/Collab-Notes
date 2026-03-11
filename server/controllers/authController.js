import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User from '../models/userModel.js';

const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ msg: "Please fill all the fields" })
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(401).json({ msg: "User already registered" })
    }
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
        })

        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, {
            expiresIn: '7d'
        })

        res.status(200).json(
            {
                msg: "User created Succesfully",
                token,
                user: {
                    id: newUser._id,
                    username: newUser.username,
                    email: newUser.email
                }
            });

    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Registration failed" })
    }
}
const login = async (req, res) => {
    const { email, password } = req.body;

    
    try {
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ msg: "User not found" })
        }
        const match = await bcrypt.compare(password, user.password)

        if (!match) {
            return res.status(401).json({ msg: "Invalid Credentials" })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d'
        })
        
        res.status(200).json({msg:"Login Successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            },
            token,
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({msg:"Login failed"})
    }

}

export { registerUser, login }