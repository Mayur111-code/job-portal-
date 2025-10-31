import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
dotenv.config({})

const app = express();

app.get('/', (req, res) => {
    res.send("good morning")
})
// app.get('/', (req, res) => {
//     return res.status(200).json({
//         message: "Welcome to the API!",
//         timestamp: new Date().toISOString(),
//         success: true,
//     });
// });

//midlware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: ["http://localhost:5121"],
  credentials: true,
};

app.use(cors(corsOptions))

const PORT = process.env.PORT || 5001;
const HOST = "127.0.0.1";
app.listen(PORT, HOST, () => {
connectDB();

  console.log(`http://${HOST}:${PORT}`);
});
