const express = require("express");

const app = express();

const mongoose = require("mongoose");

const path = require("path");

const Chat = require("./models/chat.js");

const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main()
    .then(() => {
        console.log("connection seccessful - - - ");

    })
    .catch(err => console.log(err));


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

//index.js route
app.get("/chat", async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", { chats });

});
//edit 
app.get("/chat/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});

//UPDATE
app.put("/chat/:id", async (req, res) => {
    let { id } = req.params;
    let { masg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id, { masg }, { runValidators: true, new: true });
    console.log(updatedChat);
    res.redirect("/chat");
});
//DELETE ROUTE
app.delete("/chat/:id", async (req, res) => {
    let { id } = req.params;
    let dltChat = await Chat.findByIdAndDelete(id);
    console.log(dltChat);
    res.redirect("/chat");

});

//new route

app.get("/chat/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/chat", (req, res) => {
    let { from, to, masg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        masg: masg,
        created_at: new Date(),
    });
    newChat.save()
        .then(res => { console.log("new chat is created......") })

        .catch((err) => {
            console.log(err);
        });
    res.redirect("/chat");
});


app.listen(8080, () => {
    console.log("server is responding---");
});