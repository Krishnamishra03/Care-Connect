import mongoose from "mongoose";

const connectDB = async () => {
    const rawMongoUri = process.env.MONGODB_URI?.trim()

    mongoose.connection.on('connected', () => console.log("Database Connected"))

    if (!rawMongoUri) {
        throw new Error("MONGODB_URI is missing")
    }

    const mongoUri = rawMongoUri.includes('?')
        ? rawMongoUri
        : `${rawMongoUri}/careconnect`

    await mongoose.connect(mongoUri)

}

export default connectDB;

// Do not use '@' symbol in your databse user's password else it will show an error.
