const express= require("express");
const router = express.Router();
const allowedto = require("../middlewares/allowedTo")
const {jwtToken} =require("../middlewares/verifyToken")
const {addShippingCost, getShippingCost, updateShippingCost} = require("../controllers/shippingController")

router.use(jwtToken, allowedto("admin", "manager"));

router.post("/", addShippingCost);
router.get("/", getShippingCost);
router.patch("/:id", updateShippingCost);

module.exports = router;