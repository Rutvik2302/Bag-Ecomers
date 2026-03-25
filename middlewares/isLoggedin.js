const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports.isLoggedIn = async (req, res, next) => {
  if (!req.cookies.token) {
    req.flash("error", "You must be logged in to access this page");
    return res.redirect("/login");
  }
  try{
    let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);
    let user = await userModel.findOne({ email: decoded.email }).selsect("-password");
    req.user = user;
    next();
  }catch(err){
    console.log(err);
    req.flash("error", "Somthings went wrong");
    return res.redirect("/login");
  }
};
