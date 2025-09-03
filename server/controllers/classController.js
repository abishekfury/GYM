const Class = require('../models/Class');
const Trainer = require('../models/Trainer');

// Create a new class
exports.createClass = async (req, res) => {
    const { name, trainer, schedule, capacity } = req.body;

    try {
        // Check if the trainer exists
        const existingTrainer = await Trainer.findById(trainer);
        if (!existingTrainer) {
            return res.status(404).json({ message: 'Trainer not found' });
        }

        const newClass = new Class({ name, trainer, schedule, capacity });
        await newClass.save();

        res.status(201).json({ message: 'Class created successfully', class: newClass });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get all classes
exports.getClasses = async (req, res) => {
    try {
        const classes = await Class.find().populate('trainer', 'name specialization');
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};