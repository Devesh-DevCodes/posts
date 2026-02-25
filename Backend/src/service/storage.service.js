const imageKit = require("@imagekit/nodejs");

const client = new imageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer){
    const imgURL = await client.files.upload({
        file : buffer.toString("base64"),
        fileName : "image.jpg",
        folder : "posts"
    })
    return imgURL;
}

module.exports = uploadFile;