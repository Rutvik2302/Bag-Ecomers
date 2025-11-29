const mongoose = require('mongoose');


const ownerSchema = mongoose.Schema({
    fullName : {
        type: String,
        minlenth: 3,
        maxlength: 50,
        trim : true
    },
    email : String,
    password : String,
    products: {
        type:Array,
        default:[]
    },
    picture : String,
    gstin : String,
});


module.exports = mongoose.model('owner', ownerSchema);