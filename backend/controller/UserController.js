import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
export const getAllUser=async (req,res)=>{
    const users=await User.find();
    res.json(users);
}

export const createUser = async (req,res)=>{
    const {name, email, password, role} = req.body;

    const user=await User.findOne({email});
    if(user) return res.status(400).json({msg:"user already exists"});

    const passHash=await bcrypt.hash(password,10);

    await User.create({name,email,password:passHash,role:role || 'user'});

    res.send("user created successfully");  
}

export const login = async (req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(404).json({msg:"user not found"});

    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({msg:"password not match"});
    const token =jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1h'});
    res.json({token, user: {id: user._id, name: user.name, email: user.email, role: user.role}});
} 
export const auth =  async (req,res)=>{
  try{
    
    const user = await User.findById(req.user.id);
    res.json({msg:'protected data',id:user._id,name:user.name,email:user.email,role:user.role,user:req.user});
  }
  catch(err){
    return res.status(403).json({msg:"Invalid token"})
  }
}

export const updateUserRole = async (req,res)=>{
  try{
    const {email, role} = req.body;
    const user = await User.findOneAndUpdate({email}, {role}, {new: true});
    if(!user) return res.status(404).json({msg:"user not found"});
    res.json({msg:"Role updated successfully", user});
  }
  catch(err){
    return res.status(500).json({msg:"Error updating role"})
  }
}
