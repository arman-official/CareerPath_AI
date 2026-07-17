const express= require("express");

const app= express();

app.use(express.json());

// always use cookie parser before calling any route that uses cookies
const cookieParser= require("cookie-parser");
app.use(cookieParser());


// require all routes here
const authRouter= require("./routes/auth.routes.js");

// routes
app.use("/api/auth",authRouter);

module.exports= app;