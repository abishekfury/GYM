const Trainer = require('../models/Trainer');

// Create a new trainer profile
exports.createTrainer = async (req, res) => {
  const { name, specialization, availability, experience } = req.body;

  try {
    const newTrainer = new Trainer({ name, specialization, availability, experience });
    await newTrainer.save();

    res.status(201).json({ message: 'Trainer profile created successfully', trainer: newTrainer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all trainer profiles
exports.getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find();
    res.status(200).json(trainers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
