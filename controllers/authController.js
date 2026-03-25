const userModel = require("../models/use-model");
const bcrypt = require("bcrypt");
const saltRounds = 10;
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/genrateToken");

module.exports.registeruser = async (req, res) => {
  try {
    let { email, password, fullName } = req.body;

    let user = await userModel.findOne({ email: email });
    if (user) {
      return res.status(400).send("User already exists");
    }

    bcrypt.genSalt(saltRounds, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) {
          return res.send(err.message);
        } else {
          if (email && password && fullName) {
            let user = await userModel.create({
              email,
              password: hash,
              fullName,
            });
            let token = generateToken(user);
            res.cookie("token", token);
            res.status(200).send("user registered successfully");
          } else {
            res.status(400).send("Fill the form correctly");
          }
        }
      });
    });
  } catch (err) {
    res.status(500).send("Error in registering user");
  }
};

module.exports.loginUser = async (req, res) => {
  let { email, password } = req.body;
  try {
    let user = await userModel.findOne({ email: email });
    if (!user) {
      return res.status(400).send("User not found");
    }
    bcrypt.compare(password, user.password, (err, result) => {
      if (result) {
        let token = generateToken(user);
        res.cookie("token", token);
        return res.status(200).send("Login successful");
      } else {
        return res.status(400).send("Invalid credentials");
      }
    });
  } catch (err) {
    res.status(500).send("Error in logging in");
  }
};
