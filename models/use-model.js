const mongoose = require('mongoose');



const userSchema = mongoose.Schema({
    fullName : {
        type: String,
        minlenth: 3,
        maxlength: 50,
        trim : true
    },
    email : String,
    password : String,
    cart: {
        type:Array,
        default:[]
    },
    isadmin: Boolean,
    oerders: {
        type:Array,
        default:[]
    },
    contact : Number,
    picture : String
});


module.exports = mongoose.model('users', userSchema);