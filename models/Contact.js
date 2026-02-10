const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    fullName: {
        type: String,
        require: true
    },
    phones: [String],
    socialMedia: {
        faceBook: {
            type: String,
            trim: true
        },
        linkedIn: {
            type: String,
            trim: true
        }
    }
});


const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;