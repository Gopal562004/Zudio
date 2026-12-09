const dns = require("dns");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/product.model");

dotenv.config();
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Item-only studio product photos (no human models), 100% unique per product
const zudioProducts = [
  {
    name: "Beige Ribbed Knit Sweater",
    sku: "ZUD-SW-101",
    material: "100% Combed Cotton Knit (310 GSM)",
    fit: "Relaxed Drop-Shoulder Fit",
    care: "Machine wash cold gentle, dry flat",
    highlights: [
      "Breathable textured vertical rib knit",
      "Reinforced ribbed collar, cuffs, and hem",
      "Soft brushed interior for all-day layering",
    ],
    description:
      "Soft heavyweight ribbed crewneck sweater crafted for everyday Zudio layering with a relaxed silhouette.",
    price: 899,
    brand: "Zudio Studio",
    category: "Sweatshirts",
    size: ["S", "M", "L", "XL"],
    color: ["Yellow", "Gray"],
    tags: ["Popular", "New"],
    stock: 28,
    images: ["/images/prod-knit-sweater.jpg"],
    avgRating: 4.7,
    numReviews: 18,
  },
  {
    name: "Charcoal Oversized Hoodie",
    sku: "ZUD-HD-102",
    material: "80% Cotton, 20% Recycled Fleece (340 GSM)",
    fit: "Oversized Boxy Fit",
    care: "Machine wash cold inside out, do not bleach",
    highlights: [
      "Double-lined structured hood without drawcord clutter",
      "Deep front kangaroo pocket with bartack stitching",
      "Pre-shrunk brushed fleece interior",
    ],
    description:
      "Drop-shoulder fleece hoodie in brushed cotton blend with structured hood and kangaroo pocket.",
    price: 999,
    brand: "Zudio Street",
    category: "Hoodies",
    size: ["S", "M", "L", "XL"],
    color: ["Gray"],
    tags: ["Popular"],
    stock: 34,
    images: ["/images/prod-hoodie.jpg"],
    avgRating: 4.8,
    numReviews: 24,
  },
  {
    name: "Matte Black Technical Windbreaker",
    sku: "ZUD-JK-103",
    material: "100% Water-Resistant Nylon Ripstop",
    fit: "Regular Utility Fit",
    care: "Wipe clean or cold gentle wash, line dry",
    highlights: [
      "Water-repellent matte finish outer shell",
      "High stand collar with concealed zip placket",
      "Breathable mesh lining with dual zip pockets",
    ],
    description:
      "Lightweight water-resistant zip windbreaker with high collar and clean utilitarian pockets.",
    price: 1299,
    brand: "Zudio Urban",
    category: "Jackets",
    size: ["M", "L", "XL"],
    color: ["Gray", "Blue"],
    tags: ["Popular", "Limited"],
    stock: 15,
    images: ["/images/prod-windbreaker.jpg"],
    avgRating: 4.6,
    numReviews: 14,
  },
  {
    name: "Classic Washed Denim Jacket",
    sku: "ZUD-JK-104",
    material: "100% Rigid Cotton Indigo Denim (12 oz)",
    fit: "Classic Trucker Fit",
    care: "Wash separately in cold water, hang dry",
    highlights: [
      "Authentic enzyme-washed indigo finish",
      "Antique metal shank buttons and twin chest pockets",
      "Adjustable waist tabs for custom drape",
    ],
    description:
      "Timeless medium-wash indigo trucker jacket with contrast stitching and metal shank buttons.",
    price: 1499,
    brand: "Zudio Denim",
    category: "Jackets",
    size: ["S", "M", "L", "XL"],
    color: ["Blue"],
    tags: ["Popular", "New"],
    stock: 19,
    images: ["/images/prod-denim-jacket.jpg"],
    avgRating: 4.9,
    numReviews: 31,
  },
  {
    name: "Striped Relaxed Poplin Shirt",
    sku: "ZUD-SH-105",
    material: "100% Yarn-Dyed Cotton Poplin",
    fit: "Relaxed Resort Fit",
    care: "Machine wash cold, warm iron",
    highlights: [
      "Crisp high-density poplin weave",
      "Yarn-dyed vertical stripes that resist fading",
      "Single chest patch pocket and curved hem",
    ],
    description:
      "Crisp breathable cotton poplin shirt in yarn-dyed stripes with a chest patch pocket.",
    price: 699,
    brand: "Zudio Essentials",
    category: "Men",
    size: ["S", "M", "L", "XL"],
    color: ["Blue"],
    tags: ["New"],
    stock: 22,
    images: ["/images/prod-striped-shirt.jpg"],
    avgRating: 4.5,
    numReviews: 11,
  },
  {
    name: "Minimalist Geometric Boxy Tee",
    sku: "ZUD-TS-106",
    material: "100% Combed Cotton Jersey (240 GSM)",
    fit: "Boxy Street Fit",
    care: "Machine wash cold, do not iron print",
    highlights: [
      "Heavyweight 240 GSM breathable cotton jersey",
      "High-density tonal geometric print",
      "1x1 ribbed crew neck that retains shape",
    ],
    description:
      "240 GSM combed cotton boxy t-shirt featuring subtle tonal geometric artwork.",
    price: 399,
    brand: "Zudio Street",
    category: "Tshirts",
    size: ["S", "M", "L", "XL"],
    color: ["Gray", "Yellow"],
    tags: ["New", "Popular"],
    stock: 45,
    images: ["/images/prod-graphic-tee.jpg"],
    avgRating: 4.6,
    numReviews: 29,
  },
  {
    name: "Structured Buckle Crossbody Bag",
    sku: "ZUD-BG-107",
    material: "Vegan Pebble Leatherette & Brushed Alloy",
    fit: "Compact Crossbody (22cm × 15cm)",
    care: "Wipe with a soft damp cloth",
    highlights: [
      "Scratch-resistant matte pebble finish",
      "Brushed gunmetal buckle with magnetic snap",
      "Adjustable strap for shoulder or crossbody wear",
    ],
    description:
      "Compact faux-leather shoulder and crossbody bag with matte metal buckle and adjustable strap.",
    price: 799,
    brand: "Zudio Accessories",
    category: "Bags",
    size: ["S", "M"],
    color: ["Gray"],
    tags: ["New", "Limited"],
    stock: 12,
    images: ["/images/prod-crossbody-bag.jpg"],
    avgRating: 4.8,
    numReviews: 16,
  },
  {
    name: "Straight-Fit Indigo Denim Jeans",
    sku: "ZUD-JN-108",
    material: "99% Cotton, 1% Elastane Comfort Denim",
    fit: "Straight Mid-Rise Fit",
    care: "Machine wash cold inside out",
    highlights: [
      "Subtle comfort stretch for easy movement",
      "Classic 5-pocket construction with copper rivets",
      "Clean straight leg opening",
    ],
    description:
      "Medium-wash 100% cotton straight-fit jeans with five-pocket styling and durable rivets.",
    price: 1199,
    brand: "Zudio Denim",
    category: "Jeans",
    size: ["S", "M", "L", "XL"],
    color: ["Blue"],
    tags: ["New", "Popular"],
    stock: 30,
    images: ["/images/prod-jeans.jpg"],
    avgRating: 4.8,
    numReviews: 22,
  },
  {
    name: "Olive Utility Cargo Trousers",
    sku: "ZUD-TR-109",
    material: "100% Cotton Ripstop Twill (280 GSM)",
    fit: "Relaxed Tapered Fit",
    care: "Machine wash cold, line dry",
    highlights: [
      "6-pocket utility layout with gusseted cargo flaps",
      "Articulated knee pleats for mobility",
      "Elasticated back waist with belt loops",
    ],
    description:
      "Relaxed-fit cotton twill cargo pants featuring bellows side pockets and articulated knees.",
    price: 1099,
    brand: "Zudio Urban",
    category: "Trousers",
    size: ["S", "M", "L", "XL"],
    color: ["Green"],
    tags: ["New", "Popular"],
    stock: 26,
    images: ["/images/prod-cargo-pants.jpg"],
    avgRating: 4.7,
    numReviews: 19,
  },
  {
    name: "Minimalist Canvas Weekend Tote",
    sku: "ZUD-BG-110",
    material: "16 oz Heavy Canvas & Leatherette Trim",
    fit: "Large Carryall (40cm × 34cm)",
    care: "Spot clean with mild detergent",
    highlights: [
      "Fits a 15-inch laptop and daily essentials",
      "Reinforced contrast webbing handles",
      "Interior zippered security pocket",
    ],
    description:
      "Heavyweight structured canvas tote with contrast black handles and interior zip pocket.",
    price: 699,
    brand: "Zudio Accessories",
    category: "Bags",
    size: ["M", "L"],
    color: ["Yellow", "Gray"],
    tags: ["Popular", "Limited"],
    stock: 18,
    images: ["/images/prod-tote-bag.jpg"],
    avgRating: 4.6,
    numReviews: 14,
  },
  {
    name: "Retro Cream Suede Sneakers",
    sku: "ZUD-FW-111",
    material: "Faux Leather Upper, Suede Overlays & Gum Rubber Sole",
    fit: "True to Size",
    care: "Brush suede gently, wipe sole with damp cloth",
    highlights: [
      "Cushioned memory-foam insole for all-day comfort",
      "Perforated toe box for breathability",
      "High-grip textured gum rubber cupsole",
    ],
    description:
      "Low-top court-inspired sneakers with suede overlays and cushioned everyday cupsole.",
    price: 1599,
    brand: "Zudio Footwear",
    category: "Footwear",
    size: ["M", "L", "XL"],
    color: ["Yellow", "Gray"],
    tags: ["New", "Popular"],
    stock: 20,
    images: ["/images/prod-sneakers.jpg"],
    avgRating: 4.9,
    numReviews: 27,
  },
];

async function seedProducts() {
  try {
    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL is not set in server-side/.env");
    }
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB for replacing inventory...");

    const deleted = await Product.deleteMany({});
    const inserted = await Product.insertMany(zudioProducts);

    console.log(
      `Inventory replaced: removed ${deleted.deletedCount} old items, inserted ${inserted.length} item-only Zudio products.`
    );
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seedProducts();
