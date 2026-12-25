require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());
const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/api/chat", require("./routes/chatRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`VioTagNet AI running on port ${PORT}`);
});