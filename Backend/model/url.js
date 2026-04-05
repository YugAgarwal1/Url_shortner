const mongoose = require('mongoose');

const UrlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        require: true,
        unique: true
    }, 
    redirectUrl: {
        type: String,
        required: true
    },
    visitedSite: [
        {
            timestamp : Number
        }
    ]
}, {timestamps: true});

const URL = mongoose.model("url", UrlSchema);
module.exports = URL;