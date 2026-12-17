
const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB connected successfully");

        // Database disconnect event
        mongoose.connection.on("disconnected", () => {
            console.log("MongoDB disconnected");
        });

        // Database error event
        mongoose.connection.on("error", (error) => {
            console.error("MongoDB connection error:", error.message);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = dbConnection;
