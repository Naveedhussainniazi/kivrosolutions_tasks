import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    genre: {
        type: String
    },
    year: {
        type:Number
    },
    status: {
        type: String,
        default: "Available"
    }

}, {timestamps: true});

export default mongoose.model("Book", bookSchema);