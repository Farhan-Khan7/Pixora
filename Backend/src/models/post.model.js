const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "user id is required for creating an post"],
    },
    imgUrl: {
        type: String,
        required: [true, "imgUrl is required for creating post"],
    },
    caption: {
        type: String,
        default: "",
    },
});

const postModel = mongoose.model("posts", postSchema);

module.exports = postModel;
