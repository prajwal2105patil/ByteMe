import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://ByteMe:ByteMe1234567@byteme.d2uyh.mongodb.net/ByteMe');
        console.log("DB Connected");
    } catch (error) {
        console.error("Database connection error:", error.message);
        process.exit(1);
    }
}

// add your mongoDB connection string above.
// Do not use '@' symbol in your database user's password else it will show an error.