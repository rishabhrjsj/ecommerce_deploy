const Product = require("../models/Product");

/**
 * @desc    Fetch all products
 * @route   GET /api/products
 * @access  Public
 */
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

/**
 * @desc    Get a single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error(err.message);
    if (err.kind === "ObjectId") {
      return res.status(404).json({ msg: "Product not found" });
    }
    res.status(500).send("Server Error");
  }
};

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Private (requires login)
 */
exports.createProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  const image = req.file ? req.file.path : null;

  if (!name || !description || !price || !stock || !image) {
    return res.status(400).json({ msg: "Please enter all fields" });
  }

  try {
    const newProduct = new Product({
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      image,
    });

    const product = await newProduct.save();
    res.status(201).json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

/**
 * @desc    Seed initial product data
 * @route   POST /api/products/seed
 * @access  Public (for demonstration)
 */
exports.seedProducts = async (req, res) => {
  const sampleProducts = [
    {
      name: "Classic White T-Shirt",
      description:
        "A timeless, high-quality white t-shirt made from 100% premium cotton. Perfect for any occasion.",
      image: "https://placehold.co/600x400/FFFFFF/333333?text=White+T-Shirt",
      price: 25.99,
      stock: 150,
    },
    {
      name: "Slim-Fit Denim Jeans",
      description:
        "Modern slim-fit jeans with a bit of stretch for maximum comfort and style.",
      image: "https://placehold.co/600x400/557B83/FFFFFF?text=Denim+Jeans",
      price: 89.99,
      stock: 80,
    },
  ];

  try {
    await Product.deleteMany({});
    const createdProducts = await Product.insertMany(sampleProducts);
    res
      .status(201)
      .json({
        message: "Sample products have been added!",
        products: createdProducts,
      });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
