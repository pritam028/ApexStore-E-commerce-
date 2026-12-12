const mongoose = require('mongoose');
const Product = require('./models/Product');

const FLIPKART_MEGA_CATALOG = [
  // ==================== IPHONES SERIES ====================
  {
    name: "Apple iPhone 17 Pro Max (256GB, Desert Titanium)",
    category: "iPhones",
    price: 159900,
    description: "Next-gen A19 Pro Bionic chip, 48MP periscope telephoto lens, ProMotion 120Hz display, and titanium body.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 17 (128GB, Ultramarine)",
    category: "iPhones",
    price: 89900,
    description: "Dynamic Island, Action button, advanced dual camera setup with 48MP Fusion sensor, and A19 chip.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 16 Pro (128GB, Natural Titanium)",
    category: "iPhones",
    price: 119900,
    description: "Camera Control dedicated button, A18 Pro silicon, 4K 120 fps Dolby Vision video recording.",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 16 (128GB, Teal)",
    category: "iPhones",
    price: 79900,
    description: "Color-infused back glass, Apple Intelligence ready, 48MP main camera, and USB-C port.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 15 Pro Max (256GB, Blue Titanium)",
    category: "iPhones",
    price: 134900,
    description: "Strong and lightweight titanium design with A17 Pro chip and versatile 5x optical zoom camera.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 15 (128GB, Pastel Pink)",
    category: "iPhones",
    price: 65999,
    description: "Dynamic Island on base model, durable color-infused glass back, and 48MP ultra-sharp camera.",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple iPhone 14 (128GB, Midnight Blue)",
    category: "iPhones",
    price: 54999,
    description: "Super Retina XDR display, dual camera system with Photonic Engine, and all-day battery life.",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== SAMSUNG PHONES ====================
  {
    name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256GB)",
    category: "Samsung",
    price: 129999,
    description: "Galaxy AI onboard, built-in S-Pen, 200MP Quad Telephoto camera, and flat Gorilla Armor glass.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy S24 Plus 5G (256GB)",
    category: "Samsung",
    price: 84999,
    description: "QHD+ Dynamic AMOLED 2X display, Armor Aluminum frame, and AI Live Translate features.",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy Z Fold 6 (512GB, Phantom Silver)",
    category: "Samsung",
    price: 164999,
    description: "Ultra-slim foldable flagship with dual-screen multitasking, Snapdragon 8 Gen 3, and IP48 water protection.",
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy Z Flip 6 (Mint, 256GB)",
    category: "Samsung",
    price: 109999,
    description: "Pocket-sized compact folding phone with Flex Window cover screen, 50MP camera, and 4000mAh battery.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy S23 FE 5G (128GB)",
    category: "Samsung",
    price: 39999,
    description: "Fan Edition powerhouse with 120Hz AMOLED, pro-grade triple rear camera, and vapor chamber cooling.",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy A55 5G (Awesome Navy, 128GB)",
    category: "Samsung",
    price: 34999,
    description: "Metal frame mid-range killer with Knox Vault security, IP67 dust/water resistance, and 5000mAh battery.",
    image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== OTHER BRANDS (ONEPLUS & PIXEL) ====================
  {
    name: "OnePlus 12 5G (Silky Black, 256GB)",
    category: "Smartphones",
    price: 64999,
    description: "4th Gen Hasselblad camera, Snapdragon 8 Gen 3, 5400mAh battery with 100W SUPERVOOC fast charger.",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Google Pixel 9 Pro (Hazel, 128GB)",
    category: "Smartphones",
    price: 106999,
    description: "Google Tensor G4 processor with Google AI, triple pro camera system, and 7 years of OS updates.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Nothing Phone (2) (Dark Grey, 256GB)",
    category: "Smartphones",
    price: 36999,
    description: "Signature transparent Glyph Interface lighting, Nothing OS 2.5, and dual 50MP Sony IMX sensors.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== MOBILE ACCESSORIES ====================
  {
    name: "Apple 20W USB-C Fast Power Adapter",
    category: "Mobile Accessories",
    price: 1899,
    description: "Official compact power brick compatible with iPhone 14/15/16/17 and iPad models.",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "MagSafe Clear Case with Shockproof Bumper",
    category: "Mobile Accessories",
    price: 1299,
    description: "Non-yellowing anti-scratch acrylic cover with built-in N52 strong magnetic ring for fast charging.",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Anker 10,000mAh Magnetic Wireless Power Bank",
    category: "Mobile Accessories",
    price: 3499,
    description: "Snaps directly to the back of magnetic smartphones with foldable kickstand for desktop viewing.",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "9H Edge-to-Edge Privacy Tempered Glass",
    category: "Mobile Accessories",
    price: 499,
    description: "Anti-spy 28-degree privacy filter with oleophobic coating and bubble-free installation frame.",
    image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== GAMING LAPTOPS ====================
  {
    name: "ASUS ROG Strix SCAR 16 (RTX 4080, i9 14th Gen, 32GB/1TB)",
    category: "Gaming Laptops",
    price: 289990,
    description: "2.5K 240Hz Nebula HDR Mini LED display, NVIDIA GeForce RTX 4080 12GB graphics, liquid metal cooling, and per-key RGB keyboard.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Lenovo Legion Pro 7i (RTX 4070, Core i9, 32GB/1TB SSD)",
    category: "Gaming Laptops",
    price: 198990,
    description: "16-inch WQXGA 240Hz 500 nits gaming panel, AI Engine+ performance boost, Coldfront 5.0 thermal system, and all-metal anodized chassis.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Acer Predator Helios 16 (RTX 4060, Core i7 13th Gen, 16GB/1TB)",
    category: "Gaming Laptops",
    price: 124990,
    description: "165Hz IPS ultra-fast display, 5th Gen AeroBlade 3D fan technology, customizable RGB lightbar, and DTS:X Ultra audio.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "HP Omen 16 (Ryzen 7 7840HS, RTX 4060 8GB, 16GB/1TB)",
    category: "Gaming Laptops",
    price: 109990,
    description: "QHD 240Hz fast response screen, OMEN Tempest Cooling architecture, OMEN Gaming Hub performance tuning, and Bang & Olufsen sound.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Dell G15 5530 Gaming Laptop (Intel i5 13th Gen, RTX 3050 6GB)",
    category: "Gaming Laptops",
    price: 69990,
    description: "Alienware-inspired thermal cooling design with vapor chambers, 120Hz FHD anti-glare display, and Game Shift turbo-boost button.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== NON-GAMING & ULTRABOOKS ====================
  {
    name: "Apple MacBook Pro 16-inch (M3 Max Chip, 36GB Unified Memory, 1TB SSD)",
    category: "Laptops",
    price: 349900,
    description: "Liquid Retina XDR display with 1600 nits peak brightness, up to 22 hours battery life, 1080p FaceTime HD camera, and six-speaker sound system.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Apple MacBook Air 15-inch (M3 Chip, 16GB/512GB, Midnight)",
    category: "Laptops",
    price: 154900,
    description: "Strikingly thin fanless silent design, 15.3-inch Liquid Retina display, MagSafe 3 charging port, and dual external monitor support.",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Dell XPS 14 OLED (Intel Core Ultra 7, 16GB/1TB SSD, Platinum)",
    category: "Laptops",
    price: 189990,
    description: "Machined aluminum body, Gorilla Glass 3 seamless glass touchpad, 3.2K InfinityEdge touch OLED display, and dedicated Intel AI Boost engine.",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Samsung Galaxy Book4 Pro 360 (Intel Core Ultra 7, 16GB/512GB, 2-in-1)",
    category: "Laptops",
    price: 163990,
    description: "Dynamic AMOLED 2X touchscreen with bundled S-Pen stylus, 360-degree convertible hinge, Vision Booster, and seamless Galaxy ecosystem connect.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "HP Pavilion Plus 14 (AMD Ryzen 7 7840U, 16GB LPDDR5x, 1TB SSD)",
    category: "Laptops",
    price: 77990,
    description: "Ultra-lightweight sleek metal laptop, 2.8K 120Hz OLED eye-safe screen, 5MP IR camera with privacy shutter, and fast USB-PD charging.",
    image: "https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Lenovo IdeaPad Slim 5 (Intel Core i5 13th Gen, 16GB/512GB SSD)",
    category: "Laptops",
    price: 61990,
    description: "Military-grade MIL-STD-810H durability, 16:10 WUXGA anti-glare display, Dolby Audio speakers, and rapid charge battery (2 hours use in 15 mins).",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== WOMEN'S WEAR ====================
  {
    name: "Floral Embroidered A-Line Anarkali Kurti",
    category: "Womens Wear",
    price: 2499,
    description: "Breathable georgette fabric with intricate zari floral embroidery and flared hemline.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Oversized Knitted Woolen Cardigan",
    category: "Womens Wear",
    price: 3199,
    description: "Chunky knit aesthetic cardigan with drop shoulders and ultra-soft acrylic blend yarn.",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== JEWELLERY & RINGS ====================
  {
    name: "18K Gold Plated Emerald Solitaire Ring",
    category: "Jewellery",
    price: 1999,
    description: "Hypoallergenic sterling silver base layered with 18k yellow gold vermeil and a brilliant cut lab emerald.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80"
  },
  {
    name: "Vintage Kundan Pearl Jhumka Earrings",
    category: "Jewellery",
    price: 1799,
    description: "Traditional handcrafted brass drop earrings adorned with micro pearl droplets and hand-cut glass stones.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== CLOTHING ====================
  {
    name: "Oversized Heavyweight Cotton Hoodie",
    category: "Clothing",
    price: 2499,
    description: "450 GSM pure loopback French terry cotton with relaxed dropped shoulders.",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== FOOTWEAR ====================
  {
    name: "Nike Air Max 270 Urban Sneakers",
    category: "Footwear",
    price: 12995,
    description: "Boasting Nike's largest heel Air unit yet, engineered mesh upper, and bouncy comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80"
  },

  // ==================== AUDIO ====================
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "Audio",
    price: 29990,
    description: "Industry-leading active noise cancelling with 8 microphones and 30 hours battery life.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
  }
];

mongoose.connect('mongodb://127.0.0.1:27017/apexstore')
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(LAPTOP_AND_MEGA_CATALOG);
    console.log(`Database populated with ${LAPTOP_AND_MEGA_CATALOG.length} items including Gaming & Non-Gaming Laptops!`);
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

mongoose.connect('mongodb://127.0.0.1:27017/apexstore')
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(FLIPKART_MEGA_CATALOG);
    console.log(`Successfully populated ${FLIPKART_MEGA_CATALOG.length} products in MongoDB!`);
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });