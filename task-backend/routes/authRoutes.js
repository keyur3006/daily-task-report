const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const router = express.Router();

router.post("/register", async (req, res) => {
    try {
     const {email, password} = req.body;
     const existingUser = await User.findOne({email});
     if (existingUser) {
        return res.status(400).json({message:"user alredy exist"});
     }
     const hashedPassword = await bcrypt.hash(password,10);
     const user = new User({email, 
        password:hashedPassword});
    await user.save();
    res.json({message:"user registerd"});
    }

    catch (e) {
        res.status(500).json({
            message: "Server Error"
        });

    }
})
router.post("/login", async (req,res) => {
   try{
     const {email, password} = req.body;
     const foundUser = await User.findOne({email});

     if (!foundUser) {
        return res.status(400).json({message: "usre not found"});
     }
     
     const isMatch = await bcrypt.compare(
        password,
        foundUser.password
     )

    if (!isMatch) {
   return res.status(400).json({
      message: "Wrong password"
   });
}
       const token = jwt.sign(
            {
                email: foundUser.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );
        res.json({token});
   }
   catch (e) {
    res.status(500).json({message: "server error"});
   }

});

module.exports = router;
