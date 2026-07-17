const express= require("express");

const app= express();

app.use(express.json());

// require all routes here
const authRouter= require("./routes/auth.routes.js");

// routes
app.use("/api/auth",authRouter);

module.exports= app;