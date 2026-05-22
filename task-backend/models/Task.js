const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    date: String,
    taskDescripation: String,
    hoursworked: Number,
    status: {
        type: String,
        default: "Incomplete"
    },

    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",

    },

});

module.exports = mongoose.model("Task", taskSchema);