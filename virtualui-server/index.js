import express from "express"
import dotenv from "dotenv";
import {connectDb} from "./configs/connectDB.js"
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/" , (req , res)=>{
    res.json({message : " hello from server !!"})
})

app.use("/api/auth" , authRouter);

// button type ka kuch  bann gya hai ab click karane ka kamm router ka hai or authenticate kart=ne ka kaam controller ka hai
const PORT = process.env.PORT;

app.listen(PORT , ()=>{
    console.log(`server started at ${PORT}`);

    connectDb();
})
