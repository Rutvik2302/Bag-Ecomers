const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res.status(503).send("Owners already exist");
    }

    let {fullName , email, password } = req.body;
    
    let createOwner = await ownerModel.create({
      fullName,
      email,
      password
    });
    res.send(createOwner);
  });
}

router.get("/", (req, res) => {
  res.status(200).send("Owners Home Page");
});

module.exports = router;
