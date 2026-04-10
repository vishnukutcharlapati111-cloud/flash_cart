import AddressModel from "../models/address.model.js";
import UserModel from "../models/user.model.js";

// Add address
export async function addAddressController(request, response) {
  try {
    const userId = request.userId;
    const { address_line, city, state, pincode, country, mobile } = request.body;

    const createAddress = new AddressModel({
      address_line,
      city,
      state,
      country,
      pincode,
      mobile,
      userId: userId,
    });
    const saveAddress = await createAddress.save();

    const addUserAddressId = await UserModel.findByIdAndUpdate(userId, {
      $push: { address_details: saveAddress._id },
    });

    return response.json({
      message: "Address created successfully",
      error: false,
      success: true,
      data: saveAddress,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Get addresses
export async function getAddressController(request, response) {
  try {
    const userId = request.userId;

    const data = await AddressModel.find({ userId: userId, status: true }).sort({
      createdAt: -1,
    });

    return response.json({
      data: data,
      message: "Address list",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Update address
export async function updateAddressController(request, response) {
  try {
    const userId = request.userId;
    const { _id, address_line, city, state, country, pincode, mobile } =
      request.body;

    const updateAddress = await AddressModel.updateOne(
      { _id: _id, userId: userId },
      {
        address_line,
        city,
        state,
        country,
        mobile,
        pincode,
      }
    );

    return response.json({
      message: "Address updated successfully",
      error: false,
      success: true,
      data: updateAddress,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Soft delete address
export async function deleteAddressController(request, response) {
  try {
    const userId = request.userId;
    const { _id } = request.body;

    const disableAddress = await AddressModel.updateOne(
      { _id: _id, userId: userId },
      { status: false }
    );

    return response.json({
      message: "Address removed",
      error: false,
      success: true,
      data: disableAddress,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}
