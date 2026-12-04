const mongoose = require("mongoose");

const shippingSchema = new mongoose.Schema({
    governorate: {
        type: [String],
        required: [true, "governorate is required"],
    },
    shippingCost: {
        type: Number,
        required: [true, "shipping cost is required"],
    },
    isActive: {
        type: Boolean,
        default: true,
    },
},{timestamps: true});


const Shipping = mongoose.model("Shipping", shippingSchema);

module.exports = Shipping;