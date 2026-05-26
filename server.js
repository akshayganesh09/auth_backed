require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth.route");
const profileRouter = require("./routes/profile.route");

const app = express();

app.use(express.json()); // .json() collects all the flowing text data chunks and converts it to Object and set this object to req.body
app.use(cookieParser()); // parse cookies to Object if any

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/api/auth", authRouter);
app.use("/api/profiles", profileRouter);


app.listen(process.env.PORT, () => {
    console.log(`Server running at: ${process.env.PORT}`);
});