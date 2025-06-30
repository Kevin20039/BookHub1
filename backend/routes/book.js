const router=require("express").Router()
const user=require("../models/user")
const jwt=require("jsonwebtoken")
const Book=require("../models/books")
const{ authenticateToken}=require("./userAuth")


//add book-admin
router.post("/add-book",authenticateToken,async(req,res)=>{
    try {
        const {id}=req.headers;
        const User=await user.findById(id);
        if(User.role!="admin"){
            return res.status(400).json({message:"you are not authorized to perform this task"})
        }
        const book=new Book({
        url:req.body.url,
        title:req.body.title,
        author:req.body.author,
        price:req.body.price,
        desc:req.body.desc,
        languege:req.body.languege,
       })
       await book.save()
       res.status(200).json({message:"book saved"})
        
    } catch (error) {
        res.status(500).json({message:"internal server error"})
        console.log(`${error}`)
    }
})
//update book
 router.put("/update-book",authenticateToken,async(req,res)=>{
   try{ 
    const {bookid}=req.headers
    await Book.findByIdAndUpdate(bookid,{
        url:req.body.url,
        title:req.body.title,
        author:req.body.author,
        price:req.body.price,
        desc:req.body.desc,
        languege:req.body.languege, 

    })
    return res.status(200).json({message:"book updated"})
} catch(error){
    console.log("error")
    return res.status(500).json({message:"error occured"})
    

} 
 })
//delete book
router.delete("/delete-book",authenticateToken,async(req,res)=>{
    try {
        const {bookid}=req.headers
        await Book.findByIdAndDelete(bookid)
        return res.status(200).json({message:"book deleted "})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"error occured"})
    }
}) 
//get all books
router.get("/get-all-books",async (req,res)=>{
    try {
        const books=await Book.find().sort({createdAt:-1})
        return res.json({
            status:"success",
            data:books,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"error occured"})

         
    }
})
//get recently books
router.get("/get-recent-books",async (req,res)=>{
    try {
        const books=await Book.find().sort({createdAt:-1}).limit(4)
        return res.json({
            status:"success",
            data:books,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"error occured"})

         
    }
})
//get book by id
router.get("/get-book-by-id/:id",async (req,res)=>{
    try {
        const {id}=req.params
        const book=await Book.findById(id)
        return res.json({
            status:"success",
            data:book
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"error occured"})

         
    }
})


module.exports=router