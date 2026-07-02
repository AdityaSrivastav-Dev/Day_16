const User = require("../models/User")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const register =async(req,res)=>{
  try{
    const {name,email,password}=req.body;
    const oldUser = await  User.findOne({email});
    if(oldUser){
      return res.status(404).json({
        success:false,
        message:"User already exits"
      });
    }
    const hashPassword = await bcrypt.hash(password,10);
    const user = await User.create({name,email,password:hashPassword});

    res.status(201).json({
      success:true,
      message:"register successfully"
    });

  }
  catch(err){
    res.status(500).json({
      success:false,
      message:"Unable to register",
      error: err.message
    });
  }
};

const login =async(req,res)=>{
  try{
      const {email,password}=req.body;
      const  user = await User.findOne({email});
      if(!user){
        return res.status(401).json({
          success:false,
          message:"Invalid Email"
        });
      }
      const isMatch = await bcrypt.compare(password,user.password);
      if(!isMatch){
        return res.status(401).json({
          success:false,
          message:"invalid Password"
        });
      }
      const token = jwt.sign({
        id:user._id,email:user.email
      },process.env.SECRET_KEY,{expiresIn:"1d"})

      res.json({
        success:true,
        message:"login success",
        token,
        data:user
      })
  }
  catch(err){
  res.status(500).json({
    success:false,
    message:"unable to Login",
    error:err
  });
  }
};

const profile =(req,res)=>{
  res.json({
    success:true,
  message:"profile fateched",
  user:req.user
  })
  
};

const logout = (req,res) =>{
    res.json({
        success:true,
        message:"Please delete token"
    });
};


const updatePost = async(req,res)=>{
  try{
    const {id}= req.params

  }
  catch(err){
    console.log(err);
    res.status(5000).json({
      success:false,
      message:"unable to update",
      error:err.message
    })


  }
}
module.exports = {register, login, profile, logout};