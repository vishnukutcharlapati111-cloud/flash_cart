import uploadImageClodinary from "../utils/uploadImageClodinary.js";

export async function uploadImageController(request, response) {
  try {
    const file = request.file;

    const uploadImage = await uploadImageClodinary(file);

    return response.json({
      message: "Image uploaded",
      data: uploadImage,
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
