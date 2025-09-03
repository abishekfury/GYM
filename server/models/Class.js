const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    trainer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trainer',
        required: true,
    },
    schedule: {
        type: Date,
        required: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);