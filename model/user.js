const mongoose = require("mongoose");

const userschema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, require: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["user", "admin"], // allowed roles
        default: "user"
    }
    ,
    noteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "note"
    }
}, { timestamps: true })

module.exports = mongoose.model("User", userschema)