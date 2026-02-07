const mongoose = require("mongoose");

const Chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection seccessful - - - ");

    })
    .catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [  {
        from: "neha",
        to: "priya",
        masg: "send me exam sheet",
        created_at: new Date(),
    },
     {
        from: "soham",
        to: "gabali",
        masg: "ky nai ...",
        created_at: new Date(),
    },
     {
        from: "aniket",
        to: "rushya",
        masg: "Hi i am aniket ....",
        created_at: new Date(),
    },
,] ;
Chat.insertMany(allChats);