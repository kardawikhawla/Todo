const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const todoSchema = new Schema({
  action: {
    type: String,
    required: true,
  },
  isDone: {
    type: Boolean,
    default: false,
    required: true,
  },
});

module.exports = mongoose.model("Todo", todoSchema);
