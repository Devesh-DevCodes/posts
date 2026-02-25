const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    image : String,
    caption :String,
    date : Date,

})
const postModel = mongoose.model("post",postSchema);

module.exports = postModel