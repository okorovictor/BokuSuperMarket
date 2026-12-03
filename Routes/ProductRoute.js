const express = require("express");

// Import the authentication middleware
const { protect } = require("../Middleware/auth");

// improt the authorization middleware
const { authorize } = require("../Middleware/role");

const router = express.Router();

// Import the product controller
const productController = require("../Controllers/ProductController");


// define the routes
router.post("/createproduct", protect, authorize("superadmin"), productController.createProduct);

router.put("/updateproduct/:id", productController.updateProduct);

router.get("/getallproducts", productController.getAllProducts);

router.get("/getproduct/:id", productController.getProductById);

// export the router to be used in other files
module.exports = router;
