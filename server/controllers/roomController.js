import Hotel from "../models/Hotel.js";
import Room from "../models/room.js";
import { v2 as cloudinary } from "cloudinary";

// ✅ API to create a new room for a hotel
export const createRoom = async (req, res) => {
  try {
    const { roomType, pricePerNight, amenities } = req.body;
    const hotel = await Hotel.findOne({ owner: req.auth.userId });

    if (!hotel)
      return res.json({ success: false, message: "No hotel found." });

    // ✅ Upload images to Cloudinary
    const uploadImages = req.files.map(async (file) => {
      const response = await cloudinary.uploader.upload(file.path);
      return response.secure_url;
    });

    const images = await Promise.all(uploadImages); // ✅ Fix: use Promise.all (capital P)

    // ✅ Create room
    await Room.create({
      hotel: hotel._id,
      roomType,
      pricePerNight: +pricePerNight,
      amenities: JSON.parse(amenities), // expects amenities to be a JSON string
      images,
    });

    res.json({ success: true, message: "Room created successfully." });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



// ✅ API to get all available rooms
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true }) // ✅ Fix: missing variable definition
      .populate({
        path: "hotel",
        populate: {
          path: "owner",
          select: "image",
        },
      })
      .sort({ createdAt: -1 }); // ✅ Fix: typo 'createAt' → 'createdAt'

    res.json({ success: true, rooms });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



// ✅ API to get all rooms for a specific hotel owner
export const getOwnerRooms = async (req, res) => {
  try {
    const hotelData = await Hotel.findOne({ owner: req.auth.userId }); // ✅ Fix: Hotel() → Hotel.findOne()

    if (!hotelData)
      return res.json({ success: false, message: "Hotel not found" });

    const rooms = await Room.find({ hotel: hotelData._id.toString() }).populate("hotel");

    res.json({ success: true, rooms });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



// ✅ API to toggle availability of a room
export const toggleRoomAvaliability = async (req, res) => {
  try {
    const { roomId } = req.body;

    const roomData = await Room.findById(roomId);
    if (!roomData) {
      return res.json({ success: false, message: "Room not found." });
    }

    roomData.isAvailable = !roomData.isAvailable;
    await roomData.save();

    res.json({ success: true, message: "Room availability updated." });
  } catch (error) {
    res.json({ success: false, message: error.message }); // ✅ Fix: message.error.message → error.message
  }
};
