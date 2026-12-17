
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDb = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDb();

// Server Port
const PORT = process.env.PORT;

app.get("/health",(req,res)=>{
    res.status(200).json({message:"health is ok "})
})

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
