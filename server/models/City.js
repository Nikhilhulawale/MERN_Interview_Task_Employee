const monggose = require("mongoose");

module.exports = monggose.model("City",
    new monggose.Schema({
        name: { type: String, required: true }
    })
);  