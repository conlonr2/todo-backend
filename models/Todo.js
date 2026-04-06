const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    category: {
        type: String,
        default: 'General'
    },
    deadline: {
        type: Date,
        default: null
    }
}, { timestamps: true });

module.exports = mongoose.model('Todo', todoSchema);