const jwt = require("jsonwebtoken");
const User = require("../models/User");


module.exports = async  (req, res, next) => {
    try{
       const authHeader = req.header("Authorization");
       
       if (!authHeader) {
        return res.status(401).json({
            message:"Authorization header missing"
        });
       }

          if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Invalid token format"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
        );

       const foundUser = await User.findOne({
    email: decoded.email
});

        if (!foundUser) {
            return res.status(401).json({message:"user not found"});
        }
        req.user = foundUser;
        next();
    }
    catch(err){

        if(err.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token expired"
            });
        }
           return res.status(401).json({
            message: "Invalid token"
        });
    }

}