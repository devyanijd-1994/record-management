import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
const signUp = async(req, res) => {
    try {
        const {username, email, password} = req.body

    if(!username || !email || !password){
        return res.status(404).json("All fields are required")
    }

    const existingUser = await User.findOne({email})
    if(existingUser){
        return res.status(404).json("User is already register")
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
        username,
        email, 
        password: hashedPassword
    })
    await user.save();
    return res.status(201).json({message: "User registered successfully"})
    } catch (error) {
        return res.status(404).json({message: error.message})
    }
}

// login Api

const login = async(req, res) => {
    try {
        const {email, password} = req.body

        if(!email || !password){
            return res.status(404).json({message:"All fields required"})
        }

       const user = await User.findOne({email})
       if(!user){
        return res.status(404).json({message: "user is not registered"})
       }

       const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"})
        }

        const token = jwt.sign({id: user._id},
            process.env.JWT_SECRET, {expiresIn: "1d"}
        )

        res.status(200).json({message: "Login successful", token})
    } catch (error) {
        return res.status(404).json({message: error.message})
    }
}


export { signUp, login };