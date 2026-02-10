require("dotenv").config();
require("./database/db");

const express = require("express");
const app = express();

const router = require("./routes/contactRoutes");

app.use(express.json());

app.use("/api/contacts", router);

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})
