import { raw } from "express";
import Address from "../models/Address.js";

// Get all addresses for a user
export const getAddresses = async (req, res) => {
  try {
    console.log(req.user);
    const addresses = await Address.find({ userId: req.user.id });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Get address by ID
export const getAddressById = async (req, res) => {
  try {
    const address = await Address.findOne({ _id: req.params.id, userId: req.user.id });

    if (!address) {
      return res.status(404).json({ message: "Address not found" });
    }

    res.json(address);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new address
export const createAddress = async (req, res) => {
  try {
    // ensure userId comes from middleware (not from req.body)
    const userId = req.user.id;

    const newAddress = new Address({
      ...req.body,
      userId, // force userId from middleware
    });

    if (req.body.isDefault) {
      await Address.updateMany(
        { userId },
        { $set: { isDefault: false } }
      );
    }

    const saved = await newAddress.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// Update address
export const updateAddress = async (req, res) => {
  try {
    if (req.body.isDefault) {
      await Address.updateMany(
        { userId: req.body.userId },
        { $set: { isDefault: false } }
      );
    }

    const updated = await Address.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete address
export const deleteAddress = async (req, res) => {
  try {
    await Address.findByIdAndDelete(req.params.id);
    res.json({ message: "Address deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
