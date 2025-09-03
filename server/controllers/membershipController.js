const Membership = require('../models/Membership');

// Create a new membership plan
exports.createMembership = async (req, res) => {
  const { name, price, duration, features } = req.body;

  try {
    const newMembership = new Membership({ name, price, duration, features });
    await newMembership.save();

    res.status(201).json({ message: 'Membership plan created successfully', membership: newMembership });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all membership plans
exports.getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find();
    res.status(200).json(memberships);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
