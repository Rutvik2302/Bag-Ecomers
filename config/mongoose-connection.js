const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/bagapp').then(()=>{
    console.log("connect")
}).catch((err)=>{
    console.log(err)
});

module.exports = mongoose.connection;