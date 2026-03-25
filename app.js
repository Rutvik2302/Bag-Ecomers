const express = require("express");
const app = express();
const port = 5000;
const ownersRoute = require("./routes/ownersRouter");
const usersRoute = require("./routes/usersRouters");
const productsRoute = require("./routes/productsRouters");
const expressSession = require("express-session");
const flash = require("connect-flash");

require("dotenv").config();

const db = require("./config/mongoose-connection");

const cookieParse = require("cookie-parser");
const path = require("path");

app.set("views", path.join(__dirname, "views"));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(cookieParse());
app.use(
  expressSession({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET,
  })
);
app.use(flash());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/owners", ownersRoute);
app.use("/user", usersRoute);
app.use("/products", productsRoute);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
