import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";


export const register= async(req,res)=>{
    try {
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"})
        }
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({message:"User already exists"})
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const newUser=new User({name,email,password:hashedPassword})
        await newUser.save()
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.status(201).json({message:"User registered successfully",token})
        
    } catch (error) {
        
    }

}

export const login = async (req,res)=>{
    const {email, password}= req.body;
    if(!email || !password){
        return res.status(400).json({message:"All fields are required"})
    }

    const user=await User.findOne({email})
    if(!user){
        return res.status(400).json({message:"User does not exist"})
    }

    const hashedPassword=await bcrypt.hash(password,10)
    const newUser=new User({email,password:hashedPassword})
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.status(201).json({message:"User login successfully",token})
        

}


const tokenBlacklist = new Set();

export const logout = async (req, res) => {
    try {
        
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided' });
        }
        
        const token = authHeader.split(' ')[1];

        tokenBlacklist.add(token);

        res.cookie('token', '', { 
            httpOnly: true,
            expires: new Date(0) 
        });
        
        res.status(200).json({ message: 'Successfully logged out' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ message: 'Error during logout' });
    }
};

export const isTokenBlacklisted = (token) => {
    return tokenBlacklist.has(token);
};