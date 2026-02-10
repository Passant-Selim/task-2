const Contact = require("../models/Contact");

const createContact = async (req, res) => {
    const {fullName, phones, socialMedia } =  req.body;
    const contact =  await Contact.create({fullName, phones, socialMedia });

    res.send({
        msg: "contact is created",
        data: contact
    });
};

const getContacts = async (req, res) => {
    const contacts = await Contact.find();

    res.send({
        data: contacts
    });
};


module.exports = {createContact, getContacts}