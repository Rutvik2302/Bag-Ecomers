const express = require("express");
const router = express.Router();


router.get("/" , (req, res) => {
    res.status(200).send("Owners Home Page");
});

router.get("/logout" , (req, res) => {
    res.status(200).send("Owners Home Page");
});

router.get("/addtoCart" , (req, res) => {
    res.status(200).send("Owners Home Page");
});

module.exports = router;