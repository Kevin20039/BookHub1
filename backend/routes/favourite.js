const router=require("express").Router()
const User=require("../models/user")
const {authenticateToken}=require("./userAuth")

//add book to favourite
router.put("/add-book-to-fav",authenticateToken,async(req,res)=>{
    try{
        const {bookid,id}=req.headers
        const userData=await User.findById(id)
        const isBookFavourite=userData.favroueites.includes(bookid)
        if(isBookFavourite){
            return res.status(200).json({message:"book is already in favourites"})
        }
        await User.findByIdAndUpdate(id,{$push:{favroueites:bookid}})
        return res.status(200).json({message:"book added to favourites"})


    }
    catch(error){
        res.status(500).json({message:"internal server error"})
    }
})
//delete book from favourites
router.put("/remove-book-from-fav",authenticateToken,async(req,res)=>{
    try {
        const {bookid,id}=req.headers
        const userData=await User.findById(id)
        const isBookFavourite=userData.favroueites.includes(bookid)
        if(isBookFavourite){
            await User.findByIdAndUpdate(id,{ $pull:{ favroueites:bookid}})
            return res.status(200).json({message:"book removed from  favourites"})
        }
       
    } catch (error) {
        res.status(500).json({message:"internal server error"})
    }
})
// Get Favourite books of a particular user
router.get("/get-favourite-books", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const userData = await User.findById(id).populate("favroueites");
        const favouriteBooks = userData.favroueites;
        
        return res.json({
            status: "Success",
            data: favouriteBooks,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "An error occurred" });
    }
});



module.exports=router