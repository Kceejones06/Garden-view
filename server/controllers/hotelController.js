import Hotel from "../models/Hotel.js";
import User from "../models/User.js";

// Register a new hotel
export const registerHotel = async (req, res) => {
  try {
    const { name, address, contact, city } = req.body;
    const owner = req.user._id;

    const existingHotel = await Hotel.findOne({ owner });
    if (existingHotel) {
      return res.status(400).json({
        success: false,
        message: "Hotel already registered.",
      });
    }

    const hotel = await Hotel.create({
      name,
      address,
      contact,
      city,
      owner,
    });

    await User.findByIdAndUpdate(owner, { role: "hotelOwner" });

    res.status(201).json({
      success: true,
      message: "Hotel registered successfully.",
      hotel,
    });
  } catch (error) {
    console.error("Register Hotel Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a hotel
export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findOneAndDelete({ owner: req.user._id });

    if (!hotel) {
      return res.json({ success: false, message: "Hotel not found" });
    }

    await User.findByIdAndUpdate(req.user._id, { role: "user" }); // optional: revert role

    res.json({ success: true, message: "Hotel deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get the logged-in user's hotel
export const getMyHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ owner: req.user._id });

    if (!hotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }

    res.json({ success: true, hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update hotel info
export const updateHotel = async (req, res) => {
  try {
    const { name, address, contact, city } = req.body;
    const updatedHotel = await Hotel.findOneAndUpdate(
      { owner: req.user._id },
      { name, address, contact, city },
      { new: true }
    );

    if (!updatedHotel) {
      return res.status(404).json({ success: false, message: "Hotel not found" });
    }

    res.json({ success: true, message: "Hotel updated successfully", hotel: updatedHotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
