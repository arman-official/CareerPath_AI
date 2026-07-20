const express= require("express");
const cors= require("cors");
const app= express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

// always use cookie parser before calling any route that uses cookies
const cookieParser= require("cookie-parser");
app.use(cookieParser());


// require all routes here
const authRouter= require("./routes/auth.routes.js");
const interviewRouter= require("./routes/interview.routes.js");

// routes
app.use("/api/auth",authRouter);
app.use("/api/interview",interviewRouter);

module.exports= app;