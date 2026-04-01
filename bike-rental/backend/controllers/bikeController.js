import Bike from "../models/Bike.js";

export const getBikes = async (req, res) => {
  const {
    search = "",
    type = "",
    available = "",
    page = 1,
    limit = 8
  } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { type: { $regex: search, $options: "i" } }
    ];
  }

  if (type && type !== "All") {
    query.type = type;
  }

  if (available === "true") {
    query.available = true;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const total = await Bike.countDocuments(query);
  const bikes = await Bike.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  res.status(200).json({
    success: true,
    message: "Bikes fetched successfully",
    data: {
      bikes,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit)
      }
    }
  });
};

export const createBike = async (req, res) => {
  const { name, type, price, available, img, rating, cc } = req.body;

  const bike = await Bike.create({
    name,
    type,
    price,
    available,
    img,
    rating,
    cc
  });

  res.status(201).json({
    success: true,
    message: "Bike created successfully",
    data: bike
  });
};

export const updateBike = async (req, res) => {
  const bike = await Bike.findByIdAndUpdate(req.params.id, req.body, { new: true });

  if (!bike) {
    return res.status(404).json({ success: false, message: "Bike not found" });
  }

  res.status(200).json({
    success: true,
    message: "Bike updated successfully",
    data: bike
  });
};

export const deleteBike = async (req, res) => {
  const bike = await Bike.findById(req.params.id);

  if (!bike) {
    return res.status(404).json({ success: false, message: "Bike not found" });
  }

  await bike.deleteOne();

  res.status(200).json({
    success: true,
    message: "Bike deleted successfully"
  });
};

export const seedDefaultBikes = async (req, res) => {
  const count = await Bike.countDocuments();

  if (count > 0) {
    return res.status(400).json({
      success: false,
      message: "Bikes already exist"
    });
  }

  const bikes = [
    { name: "Royal Enfield Classic", type: "Cruiser", price: 800, available: true, img: "🏍️", rating: 4.8, cc: 350 },
    { name: "Bajaj Pulsar NS200", type: "Sports", price: 600, available: true, img: "🏎️", rating: 4.5, cc: 200 },
    { name: "Honda Activa 6G", type: "Scooter", price: 300, available: false, img: "🛵", rating: 4.3, cc: 110 },
    { name: "KTM Duke 390", type: "Sports", price: 1200, available: true, img: "🏍️", rating: 4.9, cc: 390 },
    { name: "Yamaha MT-15", type: "Sports", price: 700, available: true, img: "🏍️", rating: 4.6, cc: 155 },
    { name: "TVS Jupiter", type: "Scooter", price: 250, available: false, img: "🛵", rating: 4.2, cc: 110 },
    { name: "Harley Davidson X440", type: "Cruiser", price: 1500, available: true, img: "🏍️", rating: 4.7, cc: 440 },
    { name: "Hero Splendor Plus", type: "Commuter", price: 200, available: true, img: "🚲", rating: 4.1, cc: 100 }
  ];

  const created = await Bike.insertMany(bikes);

  res.status(201).json({
    success: true,
    message: "Default bikes seeded",
    data: created
  });
};