require("dotenv").config();
const express = require("express");
const cors = require("cors");
const invoiceRoutes = require("./routes/invoiceRoutes");
const productRoutes = require("./routes/productRoutes");
const { seedProducts } = require("./seed/seed");

require("./config/db"); // Connect to MongoDB

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/invoices", invoiceRoutes);
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 8000;

// Start the server
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);

  await seedProducts();
});
