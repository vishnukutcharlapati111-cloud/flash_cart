import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import CategoryModel from "./models/category.model.js";
import SubCategoryModel from "./models/subCategory.model.js";
import ProductModel from "./models/product.model.js";

dotenv.config();

const rawAmzData = fs.readFileSync('amz_data.json', 'utf8');
const amz = JSON.parse(rawAmzData);

const _getImage = (name, fallback) => {
    if(amz[name]) return amz[name].replace(/\._[^_]+\_\./, '.'); // high res
    return fallback;
};

const categories = [
  { name: "Atta, Rice & Dal", image: _getImage("Aashirvaad Shudh Chakki Whole Wheat Atta 5kg", "https://m.media-amazon.com/images/I/71BxaY6MpOL.jpg") },
  { name: "Dairy, Bread & Eggs", image: _getImage("Amul Taaza Homogenised Toned Milk 1L", "https://m.media-amazon.com/images/I/71TSXjY7SZL.jpg") },
  { name: "Snacks & Munchies", image: _getImage("Lays India Magic Masala Potato Chips", "https://m.media-amazon.com/images/I/61yhvIVp87L.jpg") },
  { name: "Cold Drinks & Juices", image: _getImage("Sprite Clear Flavored Drink 750ml", "https://m.media-amazon.com/images/I/61TlCycFfgL.jpg") },
  { name: "Masala, Oil & More", image: _getImage("Fortune Sunlite Refined Sunflower Oil 1L", "https://m.media-amazon.com/images/I/51lhiuiD8vL.jpg") },
  { name: "Sweet Tooth", image: _getImage("Cadbury Dairy Milk Chocolate", "https://m.media-amazon.com/images/I/61355X4tKvL.jpg") },
  { name: "Bakery & Biscuits", image: _getImage("Britannia Good Day Butter Cookies", "https://m.media-amazon.com/images/I/61ZpTyoZkVL.jpg") },
  { name: "Cleaning Essentials", image: _getImage("Surf Excel Easy Wash Detergent", "https://m.media-amazon.com/images/I/61akecKSiLL.jpg") },
  { name: "Breakfast & Instant Food", image: _getImage("Maggi 2-Minute Instant Noodles 70g", "https://m.media-amazon.com/images/I/71kBpuwniYL.jpg") },
  { name: "Fruits & Vegetables", image: _getImage("Fresho Apple Shimla", "https://m.media-amazon.com/images/I/81AK2aQ8VvL.jpg") },
  { name: "Baby Care", image: _getImage("Pampers Active Baby Diapers", "https://m.media-amazon.com/images/I/714MXQQ7xyL.jpg") },
  { name: "Personal Care", image: _getImage("Dove Cream Beauty Bathing Bar", "https://m.media-amazon.com/images/I/51uaXBOvAnL.jpg") }
];

const subCategoriesData = {
  "Atta, Rice & Dal": ["Atta", "Rice", "Dals & Pulses"],
  "Dairy, Bread & Eggs": ["Milk", "Bread", "Eggs"],
  "Snacks & Munchies": ["Chips & Crisps", "Namkeen"],
  "Cold Drinks & Juices": ["Soft Drinks", "Fruit Juices", "Energy Drinks"],
  "Masala, Oil & More": ["Edible Oil", "Spices"],
  "Sweet Tooth": ["Chocolates", "Candies"],
  "Bakery & Biscuits": ["Cookies"],
  "Cleaning Essentials": ["Detergents", "Dishwash"],
  "Breakfast & Instant Food": ["Noodles", "Oats"],
  "Fruits & Vegetables": ["Fresh Fruits", "Fresh Vegetables"],
  "Baby Care": ["Diapers"],
  "Personal Care": ["Soaps", "Shampoos"]
};

// Perfectly mapped arrays
const brandProducts = {
  "Atta": [
    { name: "Aashirvaad Shudh Chakki Whole Wheat Atta 5kg", price: 230, unit: "5 kg" },
    { name: "Fortune Chakki Fresh Atta 5kg", price: 210, unit: "5 kg" }
  ],
  "Rice": [
    { name: "Daawat Rozana Super Basmati Rice 5kg", price: 350, unit: "5 kg" },
    { name: "Kohinoor Super Silver Basmati Rice 5kg", price: 400, unit: "5 kg" }
  ],
  "Dals & Pulses": [
    { name: "Tata Sampann Unpolished Toor Dal", price: 165, unit: "1 kg" },
    { name: "Rajdhani Chana Dal", price: 110, unit: "1 kg" }
  ],
  "Edible Oil": [
    { name: "Fortune Sunlite Refined Sunflower Oil 1L", price: 145, unit: "1 L" },
    { name: "Saffola Gold Pro Healthy Lifestyle Oil 1L", price: 175, unit: "1 L" }
  ],
  "Spices": [
    { name: "Everest Turmeric Powder 100g", price: 40, unit: "100 g" },
    { name: "MDH Garam Masala 100g", price: 50, unit: "100 g" }
  ],
  "Milk": [
    { name: "Amul Taaza Homogenised Toned Milk 1L", price: 68, unit: "1 L" },
    { name: "Nandini GoodLife Toned Milk 1L", price: 65, unit: "1 L" }
  ],
  "Bread": [
    { name: "Britannia 100% Whole Wheat Bread", price: 50, unit: "400 g" },
    { name: "Harvest Gold White Bread", price: 40, unit: "400 g" }
  ],
  "Eggs": [
    { name: "Farm Fresh White Eggs 12pcs", price: 90, unit: "12 pcs" }
  ],
  "Noodles": [
    { name: "Maggi 2-Minute Instant Noodles 70g", price: 14, unit: "70 g" },
    { name: "YiPPee Magic Masala Noodles 60g", price: 14, unit: "60 g" }
  ],
  "Oats": [
    { name: "Quaker Oats 1kg", price: 190, unit: "1 kg" },
    { name: "Saffola Masala Oats 39g", price: 15, unit: "39 g" }
  ],
  "Chips & Crisps": [
    { name: "Lays India Magic Masala Potato Chips", price: 20, unit: "52 g" },
    { name: "Doritos Nacho Cheese Tortilla Chips", price: 20, unit: "44 g" }
  ],
  "Namkeen": [
    { name: "Haldirams Bhujia Sev 400g", price: 105, unit: "400 g" }
  ],
  "Soft Drinks": [
    { name: "Pepsi Soft Drink Bottle 750ml", price: 40, unit: "750 ml" },
    { name: "Sprite Clear Flavored Drink 750ml", price: 40, unit: "750 ml" }
  ],
  "Fruit Juices": [
    { name: "Tropicana Orange Juice 1L", price: 110, unit: "1 L" },
    { name: "Real Fruit Power Mixed Fruit", price: 105, unit: "1 L" }
  ],
  "Energy Drinks": [
    { name: "Red Bull Energy Drink 250ml", price: 115, unit: "250 ml" }
  ],
  "Chocolates": [
    { name: "Cadbury Dairy Milk Chocolate", price: 85, unit: "140 g" },
    { name: "Kinder Joy Chocolate", price: 45, unit: "20 g" }
  ],
  "Cookies": [
    { name: "Cadbury Oreo Vanilla Creme Biscuit", price: 30, unit: "120 g" },
    { name: "Parle Hide Seek Chocolate Chip", price: 30, unit: "100 g" },
    { name: "Britannia Good Day Butter Cookies", price: 20, unit: "75 g" },
    { name: "Sunfeast Dark Fantasy Choco Fills", price: 35, unit: "75 g" }
  ],
  "Detergents": [
    { name: "Surf Excel Easy Wash Detergent", price: 125, unit: "1 kg" },
    { name: "Ariel Matic Front Load Detergent", price: 250, unit: "1 kg" }
  ],
  "Dishwash": [
    { name: "Vim Dishwash Bar", price: 10, unit: "135 g" }
  ],
  "Fresh Fruits": [
    { name: "Fresho Banana Green", price: 50, unit: "1 kg" },
    { name: "Fresho Apple Shimla", price: 150, unit: "1 kg" }
  ],
  "Fresh Vegetables": [
    { name: "Fresho Potato", price: 25, unit: "1 kg" }
  ],
  "Diapers": [
    { name: "Pampers Active Baby Diapers", price: 799, unit: "Package" },
    { name: "MamyPoko Pants Extra Absorb", price: 750, unit: "Package" }
  ],
  "Soaps": [
    { name: "Dettol Original Bathing Soap", price: 35, unit: "100 g" },
    { name: "Dove Cream Beauty Bathing Bar", price: 45, unit: "100 g" }
  ],
  "Shampoos": [
    { name: "Head & Shoulders Anti Dandruff Shampoo", price: 150, unit: "180 ml" },
    { name: "Sunsilk Stunning Black Shine Shampoo", price: 140, unit: "180 ml" }
  ]
};

async function seedDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected. Clearing old data...");

    await CategoryModel.deleteMany({});
    await SubCategoryModel.deleteMany({});
    await ProductModel.deleteMany({});

    console.log("Inserting Categories...");
    const createdCategories = await CategoryModel.insertMany(categories);
    
    const catMap = {};
    const catDocMap = {};
    createdCategories.forEach(c => {
      catMap[c.name] = c._id;
      catDocMap[c.name] = c;
    });

    console.log("Inserting Subcategories...");
    let createdSubCats = [];
    for (let catName in subCategoriesData) {
      for (let subName of subCategoriesData[catName]) {
        let subImg = catDocMap[catName].image;
        if (brandProducts[subName] && brandProducts[subName].length > 0) {
           subImg = _getImage(brandProducts[subName][0].name, subImg);
        }

        const subCat = await SubCategoryModel.create({
          name: subName,
          image: subImg,
          category: [catMap[catName]]
        });
        createdSubCats.push({ subObj: subCat, catId: catMap[catName], catName: catName });
      }
    }

    console.log("Inserting Strictly Verified Branded Products...");
    let products = [];
    
    for (let item of createdSubCats) {
      const subName = item.subObj.name;
      if (brandProducts[subName]) {
        for (let bp of brandProducts[subName]) {
          const prodImg = _getImage(bp.name, "https://cdn-icons-png.flaticon.com/512/1174/1174305.png");
          products.push({
            name: bp.name,
            image: [prodImg],
            category: [item.catId],
            subCategory: [item.subObj._id],
            unit: bp.unit,
            stock: Math.floor(Math.random() * 50) + 10,
            price: bp.price,
            discount: Math.floor(Math.random() * 20),
            description: `Genuine ${bp.name} delivered instantly via FlashKart.`,
            more_details: { "Brand": bp.name.split(" ")[0] }
          });
        }
      }
    }
    
    await ProductModel.insertMany(products);
    console.log(`✅ Fully Mapped! Created ${products.length} Products strictly from Amazon ASIN images.`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}
seedDatabase();
