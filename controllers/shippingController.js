const Shipping = require("../models/shippingSchema");
const asyncHandler = require("express-async-handler");
const AppErrors = require("../utils/AppErrors");

// @desc add shipping cost
// @route POST /shipping
// @access private => admin-manager

exports.addShippingCost = asyncHandler( async (req, res, next)=> {
    const {governorate, shippingCost} = req.body;
    if(!governorate || !shippingCost) return next(new AppErrors("governorate and shipping cost are required", 400));
    const shipping = await Shipping.create({governorate, shippingCost});
    res.status(200).json({
        status: "success",
        message: "shipping cost added successfully",
        data: shipping,
    });
});

// @desc get shipping cost
// @route GET /shipping
// @access private => admin-manager

exports.getShippingCost = asyncHandler( async (req, res, next)=> {
    const shipping = await Shipping.find();
    res.status(200).json({
        status: "success",
        message: "shipping costs retrieved successfully",
        data: shipping,
    });
});

// @desc update shipping cost
// @route PATCH /shipping/:id
// @access private => admin-manager
exports.updateShippingCost = asyncHandler( async (req, res, next)=> {
    const {id} = req.params;
    const shipping = await Shipping.findByIdAndUpdate(id, req.body, {new: true, runValidators: true});
    if(!shipping) return next(new AppErrors("there is no shipping cost with this id", 404));
    res.status(200).json({
        status: "success",
        message: "shipping cost updated successfully",
        data: shipping,
    });
      
    });