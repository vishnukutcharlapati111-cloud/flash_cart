import CategoryModel from "../models/category.model.js";
import SubCategoryModel from "../models/subCategory.model.js";
import ProductModel from "../models/product.model.js";

// Add category
export async function addCategoryController(request, response) {
  try {
    const { name, image } = request.body;

    if (!name || !image) {
      return response.status(400).json({
        message: "Please provide name and image",
        error: true,
        success: false,
      });
    }

    const addCategory = new CategoryModel({ name, image });
    const saveCategory = await addCategory.save();

    if (!saveCategory) {
      return response.status(500).json({
        message: "Category not created",
        error: true,
        success: false,
      });
    }

    return response.json({
      message: "Category added successfully",
      data: saveCategory,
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

// Get categories
export async function getCategoryController(request, response) {
  try {
    const data = await CategoryModel.find().sort({ createdAt: -1 });

    return response.json({
      data: data,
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

// Update category
export async function updateCategoryController(request, response) {
  try {
    const { _id, name, image } = request.body;

    const update = await CategoryModel.updateOne(
      { _id: _id },
      { name, image }
    );

    return response.json({
      message: "Category updated successfully",
      success: true,
      error: false,
      data: update,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Delete category
export async function deleteCategoryController(request, response) {
  try {
    const { _id } = request.body;

    const checkSubCategory = await SubCategoryModel.find({
      category: { $in: [_id] },
    }).countDocuments();

    const checkProduct = await ProductModel.find({
      category: { $in: [_id] },
    }).countDocuments();

    if (checkSubCategory > 0 || checkProduct > 0) {
      return response.status(400).json({
        message: "Category is in use. Remove related subcategories and products first.",
        error: true,
        success: false,
      });
    }

    const deleteCategory = await CategoryModel.deleteOne({ _id: _id });

    return response.json({
      message: "Category deleted successfully",
      data: deleteCategory,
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
