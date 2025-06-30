const router=require("express").Router()
const user=require("../models/user")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")
const{ authenticateToken}=require("./userAuth")

//sign up
router.post("/sign-up",async(req,res)=>{
    try {
        const{username,email,password,address}=req.body
        //check username length is more than 4
        if(username.length<4){
            return res.status(400).json({message:"Username length should be more than 3"})
        }
        //check username already exist
        const userExist=await user.findOne({username:username})
        if(userExist){
            return res.status(400).json({message:"User already exist"})

        }
        //check email already exist
        const emailExist=await user.findOne({email:email})
        if(emailExist){ 
            return res.status(400).json({message:"email already exist"})

        }
        //check passwords lenght
         if(password.length<=5){
             return res.status(400).json({message:"password length must be more than 5"}) 

         }
         const hashpass= await bcrypt.hash(password,10)
         const newuser= new user({
             username:username,
             email:email,
             password:hashpass, 
             address:address,
         })
          await newuser.save();
           res.status(200).json({message:"sign-up successfull"})
  
    } catch (error) {
        res.status(500).json({message:"internal server error"})
        console.log(`${error}`)
    }
})
//login
router.post("/sign-in",async(req,res)=>{
    try{

    const {username,password}=req.body
    const userExist=await user.findOne({username})
    if(!userExist){
        res.status(400).json({message:"invalid credentials"})
    } 
    await bcrypt.compare(password,userExist.password,(err,data)=>{
        if(data){
            const authClaim=[{name:userExist.username},{role:userExist.role},]
            const token=jwt.sign({authClaim},"bookStore123",{expiresIn:"30d",})
            res.status(200).json({id:userExist._id,
                role:userExist.role,
                token:token,
             })
        }
        else{
            res.status(400).json({message:"invalid credentials"})
        }
    })
   

    } catch (error) {
        res.status(500).json({message:"internal server error"})
        console.log(`${error}`)
    }
})
//get-user-information
router.get("/get-user-information",authenticateToken,async(req,res)=>{
    try {
        const {id}=req.headers
        const data=await user.findById(id).select('-password')
        return res.status(200).json(data)
    } catch (error) {
        res.status(400).json({message:"invalid credentials"})
    }
})
//update address
router.put("/update-address",authenticateToken,async (req,res)=>{
    try {
        const {id}=req.headers
        const {address}=req.body
        await user.findByIdAndUpdate(id,{address:address})
        return res.status(200).json({message:"Address updated succesfully"})

    } catch (error) {
        res.status(500).json({message:"Internal server error"})
    }

})

module.exports=router