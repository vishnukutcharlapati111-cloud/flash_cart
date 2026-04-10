import ProductModel from "../models/product.model.js";

// Create product
export async function createProductController(request, response) {
  try {
    const {
      name, image, category, subCategory, unit, stock,
      price, discount, description, more_details,
    } = request.body;

    if (!name || !image[0] || !category[0] || !subCategory[0] || !unit || !price || !description) {
      return response.status(400).json({
        message: "Please provide all required fields",
        error: true,
        success: false,
      });
    }

    const product = new ProductModel({
      name, image, category, subCategory, unit, stock,
      price, discount, description, more_details,
    });
    const saveProduct = await product.save();

    return response.json({
      message: "Product created successfully",
      data: saveProduct,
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

// Get products (paginated)
export async function getProductController(request, response) {
  try {
    let { page, limit, search } = request.body;

    if (!page) page = 1;
    if (!limit) limit = 10;

    const query = search
      ? { $text: { $search: search } }
      : {};

    const skip = (page - 1) * limit;

    const [data, totalCount] = await Promise.all([
      ProductModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("category subCategory"),
      ProductModel.countDocuments(query),
    ]);

    return response.json({
      message: "Product data",
      error: false,
      success: true,
      totalCount,
      totalPage: Math.ceil(totalCount / limit),
      data,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Get products by category
export async function getProductByCategory(request, response) {
  try {
    const { id } = request.body;

    const product = await ProductModel.find({
      category: { $in: id },
    }).limit(15);

    return response.json({
      message: "Category product list",
      data: product,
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

// Get products by category and subcategory
export async function getProductByCategoryAndSubCategory(request, response) {
  try {
    let { categoryId, subCategoryId, page, limit } = request.body;

    if (!categoryId || !subCategoryId) {
      return response.status(400).json({
        message: "Please provide categoryId and subCategoryId",
        error: true,
        success: false,
      });
    }

    if (!page) page = 1;
    if (!limit) limit = 10;

    const query = {
      category: { $in: categoryId },
      subCategory: { $in: subCategoryId },
    };

    const skip = (page - 1) * limit;

    const [data, dataCount] = await Promise.all([
      ProductModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      ProductModel.countDocuments(query),
    ]);

    return response.json({
      message: "Product list",
      data,
      totalCount: dataCount,
      page,
      limit,
      success: true,
      error: false,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Get product details
export async function getProductDetails(request, response) {
  try {
    const { productId } = request.body;

    const product = await ProductModel.findOne({ _id: productId });

    return response.json({
      message: "Product details",
      data: product,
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

// Update product
export async function updateProductDetails(request, response) {
  try {
    const { _id } = request.body;

    if (!_id) {
      return response.status(400).json({
        message: "Please provide product _id",
        error: true,
        success: false,
      });
    }

    const updateProduct = await ProductModel.findByIdAndUpdate(_id, {
      ...request.body,
    });

    return response.json({
      message: "Product updated successfully",
      data: updateProduct,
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

// Delete product
export async function deleteProductDetails(request, response) {
  try {
    const { _id } = request.body;

    if (!_id) {
      return response.status(400).json({
        message: "Please provide product _id",
        error: true,
        success: false,
      });
    }

    const deleteProduct = await ProductModel.deleteOne({ _id: _id });

    return response.json({
      message: "Product deleted successfully",
      error: false,
      success: true,
      data: deleteProduct,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

// Search products
export async function searchProduct(request, response) {
  try {
    let { search, page, limit } = request.body;

    if (!page) page = 1;
    if (!limit) limit = 10;

    const query = search
      ? { $text: { $search: search } }
      : {};

    const skip = (page - 1) * limit;

    const [data, dataCount] = await Promise.all([
      ProductModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("category subCategory"),
      ProductModel.countDocuments(query),
    ]);

    return response.json({
      message: "Product data",
      error: false,
      success: true,
      data,
      totalCount: dataCount,
      totalPage: Math.ceil(dataCount / limit),
      page,
      limit,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}
