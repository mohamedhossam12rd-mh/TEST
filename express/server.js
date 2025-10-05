const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const ratelimit = require("express-rate-limit")
const app = express()

dotenv.config();
app.use(cors());
app.use(
    helmet({
        
    }));

app.use(
    ratelimit({
    window : 15 * 60 * 1000,
    max : 5 ,
    massage : "too many requests , please try again later"
}));
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})