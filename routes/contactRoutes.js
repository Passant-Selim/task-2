const express = require("express");
const router = express.Router();

const {createContact, getContacts} = require("../controller/contactController")

router.post("/", createContact);
router.get("/", getContacts);


module.exports = router;
