import {Request , Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import generateToken from "../utils/generateToken";

export const registerUser = async (req: Request, res: Response) => {
    try {
        const {name, email, password, username} = req.body;

        // Validate input
        if(!name || !email || !password || !username) {
            return res.status(400).json({message: "Please fill all fields"});
        }

        // Check if user already exists
        const userExists = await User.findOne({$or: [{email}, {username}]});
        if(userExists) {
            return res.status(400).json({message: "User with this email or username already exists"});
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            username,
            password: hashedPassword
        });

        // Return Token
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            username: user.username,
            token: generateToken(user._id.toString())
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Server Error"});
    }
};

export const loginUser = async( req : Request , res: Response) => {
    try{
        const{email,password} = req.body;

        if(!email|| !password){
            return res.status(400).json({message: "Please provide email and password"});
        }

        //Find User

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }

        // Compare Passwords
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"});
        }

        // Return token
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            username:user.username,
            token: generateToken(user._id.toString()),
        });
    } catch(error){
        console.error(error);
        res.status(500).json({message: "Server Error"});
    }

    };

