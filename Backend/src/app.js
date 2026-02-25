// to create server
const express = require("express");
const multer = require("multer"); // 
const uploadFile = require("./service/storage.service");
const postModel = require("./models/post.model");
const cors = require("cors");

const app = express(); // create server instance
app.use(cors());
app.use(express.json()); // middleware to parse json data

const upload = multer({
    storage : multer.memoryStorage()
});


app.post("/create-post" ,upload.single("image") , async (req,res)=>{
    // console.log(req.body);

    const resultURL = await uploadFile(req.file.buffer);
    console.log(resultURL); 

    const post = await postModel.create({
        image : resultURL.url,
        caption : req.body.caption,
        date : new Date()
    })

    return res.status(201).json({
        message : "post created successfully",
        post
    })
})


app.get("/posts",async (req,res)=>{

    const posts = await postModel.find();
    return res.status(200).json({
        message : "posts fetched successfully",
        posts
    })
})

module.exports = app;