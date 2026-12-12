// Fallback curated mock products with images and prices
const FALLBACK_PRODUCTS = [
  // IPHONES
  {
    _id: "ip_17pm",
    name: "Apple iPhone 17 Pro Max (256GB, Desert Titanium)",
    category: "iPhones",
    price: 159900,
    description: "Next-gen A19 Pro Bionic chip, 48MP periscope telephoto lens, ProMotion 120Hz display, and titanium body.",
    image: "https://www.istudio.store/cdn/shop/files/TH_iPhone_15_Pro_Max_Natural_Titanium_PDP_Image_Position-1A_Natural_Titanium_Color.jpg?v=1707278006"
  },
  {
    _id: "ip_17",
    name: "Apple iPhone 17 (128GB, Ultramarine)",
    category: "iPhones",
    price: 89900,
    description: "Dynamic Island, Action button, advanced dual camera setup with 48MP Fusion sensor, and A19 chip.",
    image: "https://www.mobiledokan.com/media/apple-iphone-16-plus-ultramarine-official-image_2.webp"
  },
  {
    _id: "ip_16p",
    name: "Apple iPhone 16 Pro (128GB, Natural Titanium)",
    category: "iPhones",
    price: 119900,
    description: "Camera Control dedicated button, A18 Pro silicon, 4K 120 fps Dolby Vision video recording.",
    image: "https://mcprod.jumbo.ae/media/catalog/product/i/p/iphone_16_pro_natural_titanium_pdp_image_position_1__en-me.jpg"
  },
  {
    _id: "ip_16",
    name: "Apple iPhone 16 (128GB, Teal)",
    category: "iPhones",
    price: 79900,
    description: "Color-infused back glass, Apple Intelligence ready, 48MP main camera, and USB-C port.",
    image: "https://i5.walmartimages.com/seo/AT-T-iPhone-16-128GB-Teal-Apple-Intelligence_1fb37735-2473-41fb-912e-936a95049c30.85758052dd5630da9c43357e8bf748ae.jpeg"
  },
  {
    _id: "ip_15pm",
    name: "Apple iPhone 15 Pro Max (256GB, Blue Titanium)",
    category: "iPhones",
    price: 134900,
    description: "Strong and lightweight titanium design with A17 Pro chip and versatile 5x optical zoom camera.",
    image: "https://m.media-amazon.com/images/I/815eN0AS-CL._AC_SL1500_.jpg"
  },
  {
    _id: "ip_15",
    name: "Apple iPhone 15 (128GB, Pastel Pink)",
    category: "iPhones",
    price: 65999,
    description: "Dynamic Island on base model, durable color-infused glass back, and 48MP ultra-sharp camera.",
    image: "https://www.apple.com/newsroom/images/2023/09/apple-offers-more-ways-to-order-the-new-lineups/geo/Apple-iPhone-15-lineup-pink-geo_inline.jpg.large.jpg"
  },
  {
    _id: "ip_14",
    name: "Apple iPhone 14 (128GB, Midnight Blue)",
    category: "iPhones",
    price: 54999,
    description: "Super Retina XDR display, dual camera system with Photonic Engine, and all-day battery life.",
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6505/6505109_sd.jpg"
  },

  // SAMSUNG
  {
    _id: "sam_s24u",
    name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256GB)",
    category: "Samsung",
    price: 129999,
    description: "Galaxy AI onboard, built-in S-Pen, 200MP Quad Telephoto camera, and flat Gorilla Armor glass.",
    image: "https://m.media-amazon.com/images/I/81vxWpPpgNL.jpg"
  },
  {
    _id: "sam_s24p",
    name: "Samsung Galaxy S24 Plus 5G (256GB)",
    category: "Samsung",
    price: 84999,
    description: "QHD+ Dynamic AMOLED 2X display, Armor Aluminum frame, and AI Live Translate features.",
    image: "https://www.techexchange.co.za/wp-content/uploads/2024/02/samsung-galaxy-s24-plus-5g-256gb-dual-sim-onyx-black-new.jpg"
  },
  {
    _id: "sam_fold6",
    name: "Samsung Galaxy Z Fold 6 (512GB, Phantom Silver)",
    category: "Samsung",
    price: 164999,
    description: "Ultra-slim foldable flagship with dual-screen multitasking, Snapdragon 8 Gen 3, and IP48 water protection.",
    image: "https://mobappy.co.jp/wp-content/uploads/2024/12/zfold6.png"
  },
  {
    _id: "sam_flip6",
    name: "Samsung Galaxy Z Flip 6 (Mint, 256GB)",
    category: "Samsung",
    price: 109999,
    description: "Pocket-sized compact folding phone with Flex Window cover screen, 50MP camera, and 4000mAh battery.",
    image: "https://clicnova.ma/wp-content/uploads/2025/12/samsung-galaxy-z-flip-6-5g-dual-sim-mint-12gb-256-gb-smf741blgamwd-600x686.png"
  },
  {
    _id: "sam_s23fe",
    name: "Samsung Galaxy S23 FE 5G (128GB)",
    category: "Samsung",
    price: 39999,
    description: "Fan Edition powerhouse with 120Hz AMOLED, pro-grade triple rear camera, and vapor chamber cooling.",
    image: "https://a-static.mlcdn.com.br/800x560/samsung-galaxy-s23-fe-5g-smartphone-android-128gb-verde/magazineluiza/237985600/bba751160bb381b9764fb472eb7245f3.jpg"
  },
  {
    _id: "sam_a55",
    name: "Samsung Galaxy A55 5G (Awesome Navy, 128GB)",
    category: "Samsung",
    price: 34999,
    description: "Metal frame mid-range killer with Knox Vault security, IP67 dust/water resistance, and 5000mAh battery.",
    image: "https://m.media-amazon.com/images/I/71EeBkydf9L.jpg"
  },

  // OTHER SMARTPHONES
  {
    _id: "op_12",
    name: "OnePlus 12 5G (Silky Black, 256GB)",
    category: "Smartphones",
    price: 64999,
    description: "4th Gen Hasselblad camera, Snapdragon 8 Gen 3, 5400mAh battery with 100W SUPERVOOC fast charger.",
    image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/304447_2_tc4pn2.jpg"
  },
  {
    _id: "pix_9p",
    name: "Google Pixel 9 Pro (Hazel, 128GB)",
    category: "Smartphones",
    price: 106999,
    description: "Google Tensor G4 processor with Google AI, triple pro camera system, and 7 years of OS updates.",
    image: "https://www.smartech.com.cy/wp-content/uploads/2024/09/1726306260_google-pixel-9-pro-hazel-600x600-1.jpg"
  },

  // ACCESSORIES
  {
    _id: "acc_chrg",
    name: "Apple 20W USB-C Fast Power Adapter",
    category: "Mobile Accessories",
    price: 1899,
    description: "Official compact power brick compatible with iPhone 14/15/16/17 and iPad models.",
    image: "https://cpimg.tistatic.com/10589463/b/4/Apple-USB-C-20W-Power-Adapter.jpg"
  },
  {
    _id: "acc_case",
    name: "MagSafe Clear Case with Shockproof Bumper",
    category: "Mobile Accessories",
    price: 1299,
    description: "Non-yellowing anti-scratch acrylic cover with built-in N52 strong magnetic ring for fast charging.",
    image: "https://m.media-amazon.com/images/I/71KkTOJru-L.jpg"
  },
  {
    _id: "acc_pb",
    name: "Anker 10,000mAh Magnetic Wireless Power Bank",
    category: "Mobile Accessories",
    price: 3499,
    description: "Snaps directly to the back of magnetic smartphones with foldable kickstand for desktop viewing.",
    image: "https://techsmart.ph/wp-content/uploads/2025/01/3a712292e8d398773dbda7ea6958b232.png"
  },

  // GAMING LAPTOPS
  {
    _id: "lap_rog_scar16",
    name: "ASUS ROG Strix SCAR 16 (RTX 4080, i9 14th Gen, 32GB/1TB)",
    category: "Gaming Laptops",
    price: 289990,
    description: "2.5K 240Hz Nebula HDR Mini LED display, NVIDIA GeForce RTX 4080 12GB graphics, liquid metal cooling, and per-key RGB keyboard.",
    image: "https://m.media-amazon.com/images/I/71JBLqI6HbL._AC_.jpg"
  },
  {
    _id: "lap_legion_pro7",
    name: "Lenovo Legion Pro 7i (RTX 4070, Core i9, 32GB/1TB SSD)",
    category: "Gaming Laptops",
    price: 198990,
    description: "16-inch WQXGA 240Hz 500 nits gaming panel, AI Engine+ performance boost, Coldfront 5.0 thermal system, and all-metal chassis.",
    image: "https://cdn.mos.cms.futurecdn.net/S2awnLAmBMX5ZNzeteiwpP.jpg"
  },
  {
    _id: "lap_helios_16",
    name: "Acer Predator Helios 16 (RTX 4060, Core i7 13th Gen, 16GB/1TB)",
    category: "Gaming Laptops",
    price: 124990,
    description: "165Hz IPS ultra-fast display, 5th Gen AeroBlade 3D fan technology, customizable RGB lightbar, and DTS:X Ultra audio.",
    image: "https://soyacincau.com/wp-content/uploads/2023/05/230503-acer-predator-Helios-16-Neo_-Order.jpg"
  },
  {
    _id: "lap_omen_16",
    name: "HP Omen 16 (Ryzen 7 7840HS, RTX 4060 8GB, 16GB/1TB)",
    category: "Gaming Laptops",
    price: 109990,
    description: "QHD 240Hz fast response screen, OMEN Tempest Cooling architecture, OMEN Gaming Hub performance tuning, and Bang & Olufsen sound.",
    image: "https://rukminim2.flixcart.com/image/832/832/xif0q/computer/0/y/z/16-xf0059ax-gaming-laptop-hp-original-imagznzbzukkknj7.jpeg?q=70&crop=false"
  },
  {
    _id: "lap_dell_g15",
    name: "Dell G15 5530 Gaming Laptop (Intel i5 13th Gen, RTX 3050 6GB)",
    category: "Gaming Laptops",
    price: 69990,
    description: "Alienware-inspired thermal cooling design with vapor chambers, 120Hz FHD anti-glare display, and Game Shift turbo-boost button.",
    image: "https://m.media-amazon.com/images/I/611sh6oMXqL._AC_.jpg"
  },

  // NON-GAMING & ULTRABOOKS
  {
    _id: "lap_macbook_pro16",
    name: "Apple MacBook Pro 16-inch (M3 Max Chip, 36GB Unified Memory, 1TB SSD)",
    category: "Laptops",
    price: 349900,
    description: "Liquid Retina XDR display with 1600 nits peak brightness, up to 22 hours battery life, 1080p FaceTime HD camera, and studio-quality mics.",
    image: "https://macfinder.co.uk/wp-content/uploads/2023/12/img-MacBook-Pro-Retina-16-Inch-28687.jpg"
  },
  {
    _id: "lap_macbook_air15",
    name: "Apple MacBook Air 15-inch (M3 Chip, 16GB/512GB, Midnight)",
    category: "Laptops",
    price: 154900,
    description: "Strikingly thin fanless silent design, 15.3-inch Liquid Retina display, MagSafe 3 charging port, and dual external monitor support.",
    image: "https://www.hoxtonmacs.co.uk/cdn/shop/files/apple-macbook-air-15-inch-macbook-air-15-inch-m3-midnight-2024-excellent-46809211044156_1400x.jpg?v=1717516755"
  },
  {
    _id: "lap_dell_xps14",
    name: "Dell XPS 14 OLED (Intel Core Ultra 7, 16GB/1TB SSD, Platinum)",
    category: "Laptops",
    price: 189990,
    description: "Machined aluminum body, Gorilla Glass 3 seamless glass touchpad, 3.2K InfinityEdge touch OLED display, and dedicated Intel AI Boost engine.",
    image: "https://laptopmedia.com/wp-content/uploads/2024/02/7-20-scaled-e1708550017825.jpg"
  },
  {
    _id: "lap_galaxy_book4",
    name: "Samsung Galaxy Book4 Pro 360 (Intel Core Ultra 7, 16GB/512GB, 2-in-1)",
    category: "Laptops",
    price: 163990,
    description: "Dynamic AMOLED 2X touchscreen with bundled S-Pen stylus, 360-degree convertible hinge, Vision Booster, and seamless Galaxy ecosystem connect.",
    image: "https://www.showmetech.com.br/wp-content/uploads/2023/12/intel-core-ultra-showmetech-4-1024x724.webp"
  },
  {
    _id: "lap_hp_pavilion",
    name: "HP Pavilion Plus 14 (AMD Ryzen 7 7840U, 16GB LPDDR5x, 1TB SSD)",
    category: "Laptops",
    price: 77990,
    description: "Ultra-lightweight sleek metal laptop, 2.8K 120Hz OLED eye-safe screen, 5MP IR camera with privacy shutter, and fast USB-PD charging.",
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/95/MTA-138620910/hp_hp_pavilion_plus_14_ey0013au_ey0014au_ey0015au_notebook_-ryzen_7_7840u-16gb-1tb-win_11_home_-_ohs_2021-_full03_rk9pigyv.jpg"
  },
  {
    _id: "lap_ideapad_slim5",
    name: "Lenovo IdeaPad Slim 5 (Intel Core i5 13th Gen, 16GB/512GB SSD)",
    category: "Laptops",
    price: 61990,
    description: "Military-grade MIL-STD-810H durability, 16:10 WUXGA anti-glare display, Dolby Audio speakers, and rapid charge battery.",
    image: "https://m.media-amazon.com/images/I/81Y0y+GFEDL._AC_.jpg"
  },
  // ================= WOMEN'S WEAR =================
  {
    _id: "prod_601",
    name: "Floral Embroidered A-Line Anarkali Kurti",
    category: "Womens Wear",
    price: 2499,
    description: "Breathable georgette fabric with intricate zari floral embroidery, flared hemline, and three-quarter sleeves.",
    image: "https://www.clohi.in/cdn/shop/files/beige-floral-embroidered-anarkali-kurta-set-with-dupatta-6409849.jpg?v=1752038080"
  },
  {
    _id: "prod_602",
    name: "Oversized Knitted Woolen Cardigan",
    category: "Womens Wear",
    price: 3199,
    description: "Chunky knit aesthetic cardigan with tortoiseshell buttons, drop shoulders, and ultra-soft acrylic blend yarn.",
    image: "https://i.pinimg.com/originals/38/85/c4/3885c452ed28925ac9e14b2260a39398.jpg"
  },
  {
    _id: "prod_603",
    name: "Boho Pleated Tiered Maxi Dress",
    category: "Womens Wear",
    price: 2899,
    description: "Lightweight summer maxi dress featuring subtle ruffle trim, smocked elastic waist, and delicate pastel prints.",
    image: "https://lasmir.com/cdn/shop/files/boho-long-sleeve-floral-maxi-dress-with-tiered-skirt-featuring-vibrant-floral-print-womens-flowing-f-2.webp?v=1756149426&width=1080"
  },
  {
    _id: "prod_604",
    name: "High-Waist Wide Leg Linen Trousers",
    category: "Womens Wear",
    price: 2199,
    description: "Tailored relaxed silhouette with pleated front accents, dual slash pockets, and elasticated back waistband.",
    image: "https://i.pinimg.com/originals/a9/fe/d1/a9fed18cb2702749621fada3513c3520.jpg"
  },

  // ================= JEWELLERY & RINGS =================
  {
    _id: "prod_701",
    name: "18K Gold Plated Emerald Solitaire Ring",
    category: "Jewellery",
    price: 1999,
    description: "Hypoallergenic sterling silver base layered with 18k yellow gold vermeil and a brilliant cut lab emerald.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80"
  },
  {
    _id: "prod_702",
    name: "Vintage Kundan Pearl Jhumka Earrings",
    category: "Jewellery",
    price: 1799,
    description: "Traditional handcrafted brass drop earrings adorned with micro pearl droplets and hand-cut glass stones.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&auto=format&fit=crop&q=80"
  },
  {
    _id: "prod_703",
    name: "Layered Minimalist Herringbone Chain Necklace",
    category: "Jewellery",
    price: 1499,
    description: "Anti-tarnish waterproof stainless steel double layered chain with lobster clasp and adjustable extension.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80"
  },
  {
    _id: "prod_704",
    name: "Sterling Silver Crystal Huggie Hoop Earrings",
    category: "Jewellery",
    price: 1299,
    description: "925 stamped lightweight everyday hoop earrings encrusted with sparkling cubic zirconia crystals.",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80"
  },

  // ================= CLOTHING =================
  {
    _id: "prod_101",
    name: "Oversized Heavyweight Cotton Hoodie",
    category: "Clothing",
    price: 2499,
    description: "450 GSM pure loopback French terry cotton with relaxed dropped shoulders and minimal streetwear aesthetic.",
    image: "https://media.weekday.com/assets/003/26/28/262877d8a6987c1737ca5c4eb4b58a1e10a24aef_xxl-1.jpg"
  },
  {
    _id: "prod_102",
    name: "Classic Minimalist Utility Overshirt",
    category: "Clothing",
    price: 3299,
    description: "Durable ripstop cotton shirt jacket with dual chest flap pockets, tailored for versatile casual layering.",
    image: "https://weezy.in/cdn/shop/files/6061_Black9.jpg?v=1768905142&width=900"
  },

  // ================= FOOTWEAR =================
  {
    _id: "prod_201",
    name: "Nike Air Max 270 Urban Sneakers",
    category: "Footwear",
    price: 12995,
    description: "Boasting Nike's largest heel Air unit yet, engineered mesh upper, and all-day bouncy comfort.",
    image: "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/efwa2z2axzuqhv35gxbz/AIR+MAX+270.png"
  },
  {
    _id: "prod_202",
    name: "Classic Retro Low Top Leather Sneakers",
    category: "Footwear",
    price: 5999,
    description: "Handcrafted full-grain leather sneakers with vulcanized rubber sole and clean monochrome silhouette.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80"
  },

  // ================= AUDIO =================
  {
    _id: "prod_301",
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "Audio",
    price: 29990,
    description: "Industry-leading active noise cancelling with 8 microphones, 30 hours battery life, and crystal-clear audio.",
    image: "https://www.bhphotovideo.com/images/images2000x2000/sony_wh1000xm5_s_wh_1000xm5_noise_canceling_wireless_over_ear_1706394.jpg"
  },
  {
    _id: "prod_302",
    name: "Nothing Ear (2) True Wireless Earbuds",
    category: "Audio",
    price: 9999,
    description: "Ultra-lightweight transparent design with custom 11.6mm drivers, 24-bit Hi-Res audio, and personalized ANC.",
    image: "https://static.digit.in/NPN_nothing-ear-2-true-wireless-earbuds-1781277602.webp"
  },

  // ================= WEARABLES =================
  {
    _id: "prod_401",
    name: "Apple Watch Ultra 2 GPS + Cellular",
    category: "Wearables",
    price: 89900,
    description: "Rugged titanium case, dual-frequency precision GPS, up to 36 hours battery life, and 100m water resistance.",
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6574/6574409_sd.jpg"
  },
  {
    _id: "prod_402",
    name: "Samsung Galaxy Watch 6 Classic",
    category: "Wearables",
    price: 33999,
    description: "Timeless stainless steel look with rotating physical bezel, ECG sensor, and personalized sleep coaching.",
    image: "https://tse2.mm.bing.net/th/id/OIF.p4GZiJe8AgtQ7xu81Iojwg?r=0&pid=Api&P=0&h=180"
  },

  // ================= ACCESSORIES =================
  {
    _id: "prod_501",
    name: "Keychron K2 V2 Mechanical Keyboard",
    category: "Accessories",
    price: 8499,
    description: "Compact 75% wireless mechanical keyboard with Mac & Windows support, hot-swap PCB, and RGB backlighting.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
  },
  {
    _id: "prod_502",
    name: "Logitech MX Master 3S Wireless Mouse",
    category: "Accessories",
    price: 9995,
    description: "Ergonomic quiet click mouse featuring 8,000 DPI sensor on glass and MagSpeed electromagnetic scroll wheel.",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80"
  }
];

let allProducts = [];
let cart = JSON.parse(localStorage.getItem('apex_cart') || '[]');
let currentAuthMode = 'login';

// Initialize UI
window.addEventListener('DOMContentLoaded', async () => {
  renderAuthHeader();
  await fetchProducts();
  updateCartDrawerUI();
});

// Fetch catalog from backend API or fallback
async function fetchProducts() {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      allProducts = data.length > 0 ? data : FALLBACK_PRODUCTS;
    } else {
      allProducts = FALLBACK_PRODUCTS;
    }
  } catch (e) {
    allProducts = FALLBACK_PRODUCTS;
  }
  renderProductGrid(allProducts);
}

// Render products
function renderProductGrid(products) {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No products match your criteria.</p>`;
    return;
  }

  container.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="card-img-wrap">
        <span class="product-badge">${product.category || 'Gear'}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="card-details">
        <span class="card-category">${product.category || 'Technology'}</span>
        <h3 class="card-title">${product.name}</h3>
        <p class="card-desc">${product.description}</p>
        <div class="card-footer-info">
          <div class="card-price">₹${product.price.toLocaleString('en-IN')}</div>
          <div class="card-actions">
            <a href="product.html?id=${product._id}" class="btn-icon" title="View Full Page" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
            <button class="btn-icon" title="Quick View" onclick="showProductDetails('${product._id}')">
              <i class="fa-regular fa-eye"></i>
            </button>
            <button class="btn btn-primary" onclick="addToCart('${product._id}')">
              <i class="fa-solid fa-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// Search filter
function handleSearch() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = allProducts.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.description.toLowerCase().includes(query)
  );
  renderProductGrid(filtered);
}

// Category filter
function filterCategory(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  if (category === 'all') {
    renderProductGrid(allProducts);
  } else {
    renderProductGrid(allProducts.filter(p => p.category === category));
  }
}

// Quickview Modal
function showProductDetails(id) {
  const p = allProducts.find(item => item._id === id);
  if (!p) return;

  const content = document.getElementById('quickviewContent');
  content.innerHTML = `
    <img src="${p.image}" alt="${p.name}" class="quickview-img">
    <div class="quickview-info">
      <span class="card-category">${p.category || 'Featured'}</span>
      <h2>${p.name}</h2>
      <div class="price">₹${p.price.toLocaleString('en-IN')}</div>
      <p style="color: var(--text-muted); margin-bottom: 20px; font-size: 0.95rem;">${p.description}</p>
      <div style="display: flex; gap: 10px;">
        <button class="btn btn-primary" style="flex:1;" onclick="addToCart('${p._id}'); closeModal('detailsModal');">
          <i class="fa-solid fa-bag-shopping"></i> Add to Cart
        </button>
        <a href="product.html?id=${p._id}" class="btn btn-outline" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
          Full Specs
        </a>
      </div>
    </div>
  `;
  openModal('detailsModal');
}

// Cart functionality
function addToCart(productId) {
  const product = allProducts.find(p => p._id === productId) || FALLBACK_PRODUCTS.find(p => p._id === productId);
  if (!product) return;

  const existing = cart.find(item => item._id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartDrawerUI();
  showToast(`Added "${product.name}" to cart!`);
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i._id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i._id !== productId);
  }
  saveCart();
  updateCartDrawerUI();
}

function saveCart() {
  localStorage.setItem('apex_cart', JSON.stringify(cart));
}

function updateCartDrawerUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cartCountBadge');
  const totalItems = document.getElementById('cartTotalItems');
  
  if (badge) badge.innerText = totalCount;
  if (totalItems) totalItems.innerText = totalCount;

  const itemList = document.getElementById('cartItemList');
  if (!itemList) return;

  if (cart.length === 0) {
    itemList.innerHTML = `
      <div style="text-align:center; padding: 40px 0; color: var(--text-muted);">
        <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; margin-bottom: 12px; color: #cbd5e1;"></i>
        <p>Your bag is empty.</p>
      </div>`;
    const subtotalEl = document.getElementById('cartSubtotalPrice');
    const finalTotalEl = document.getElementById('cartFinalTotal');
    if (subtotalEl) subtotalEl.innerText = '₹0';
    if (finalTotalEl) finalTotalEl.innerText = '₹0';
    return;
  }

  itemList.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateCartQuantity('${item._id}', -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQuantity('${item._id}', 1)">+</button>
        </div>
      </div>
      <button class="icon-close" style="font-size:1.2rem;" onclick="updateCartQuantity('${item._id}', -${item.quantity})">&times;</button>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const subtotalEl = document.getElementById('cartSubtotalPrice');
  const finalTotalEl = document.getElementById('cartFinalTotal');
  if (subtotalEl) subtotalEl.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
  if (finalTotalEl) finalTotalEl.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
}

function toggleCartDrawer(show) {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (!drawer || !backdrop) return;
  if (show) {
    drawer.classList.remove('hidden');
    backdrop.classList.remove('hidden');
  } else {
    drawer.classList.add('hidden');
    backdrop.classList.add('hidden');
  }
}

// ----------------- CHECKOUT FLOW -----------------

// Switches UI blocks based on payment method chosen
function handlePaymentMethodChange() {
  const method = document.getElementById('orderPaymentMethod').value;
  const upiSec = document.getElementById('upiPaymentSection');
  const cardSec = document.getElementById('cardPaymentSection');
  const netSec = document.getElementById('netbankingSection');

  // Sabhi ko default hide karo
  if (upiSec) upiSec.style.display = 'none';
  if (cardSec) cardSec.style.display = 'none';
  if (netSec) netSec.style.display = 'none';

  // Toggle active section
  if (method === 'UPI / QR Code' && upiSec) {
    upiSec.style.display = 'block';
  } else if (method === 'Credit / Debit Card' && cardSec) {
    cardSec.style.display = 'block';
  } else if (method === 'Net Banking' && netSec) {
    netSec.style.display = 'block';
  }
}

// Triggered when clicking Proceed to Checkout
function executeCheckout() {
  const token = localStorage.getItem('apex_token');
  if (!token) {
    showToast('Please sign in before placing an order.');
    openModal('authModal');
    return;
  }

  if (cart.length === 0) {
    showToast('Your cart is empty.');
    return;
  }

  const userJson = localStorage.getItem('apex_user');
  if (userJson) {
    const user = JSON.parse(userJson);
    const nameInput = document.getElementById('orderCustName');
    if (nameInput) nameInput.value = user.name || '';
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalDisplay = document.getElementById('modalPayableTotal');
  if (totalDisplay) totalDisplay.innerText = `₹${subtotal.toLocaleString('en-IN')}`;

  // Reset dropdown to default COD on open
  const methodDropdown = document.getElementById('orderPaymentMethod');
  if (methodDropdown) {
    methodDropdown.value = 'Cash on Delivery (COD)';
    handlePaymentMethodChange();
  }

  toggleCartDrawer(false);
  openModal('checkoutModal');
}

// Validates details & submits order
async function submitOrderWithDetails(e) {
  e.preventDefault();

  const token = localStorage.getItem('apex_token');
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const paymentMethod = document.getElementById('orderPaymentMethod').value;

  // Validate payment specific details
  let paymentMeta = {};
  if (paymentMethod === 'UPI / QR Code') {
    const upiId = document.getElementById('payUpiId').value.trim();
    if (!upiId) {
      showToast('Please enter your UPI ID or scan the QR code.');
      return;
    }
    paymentMeta = { upiId };
  } else if (paymentMethod === 'Credit / Debit Card') {
    const cardNum = document.getElementById('payCardNumber').value.trim();
    const expiry = document.getElementById('payCardExpiry').value.trim();
    const cvv = document.getElementById('payCardCvv').value.trim();

    if (!cardNum || !expiry || !cvv) {
      showToast('Please fill in complete Card details.');
      return;
    }
    paymentMeta = { last4Digits: cardNum.slice(-4) }; // Security best practice: store only last 4 digits
  } else if (paymentMethod === 'Net Banking') {
    const bank = document.getElementById('payBankSelect').value;
    paymentMeta = { bankName: bank };
  }

  const shippingAddress = {
    fullName: document.getElementById('orderCustName').value,
    phone: document.getElementById('orderCustPhone').value,
    address: document.getElementById('orderAddress').value,
    city: document.getElementById('orderCity').value,
    pincode: document.getElementById('orderPincode').value
  };

  const submitBtn = document.getElementById('placeOrderBtn');
  submitBtn.disabled = true;
  submitBtn.innerText = 'Processing Order...';

  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: cart.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: subtotal,
        shippingAddress,
        paymentMethod,
        paymentMeta
      })
    });

    const data = await res.json();
    if (res.ok) {
      cart = [];
      saveCart();
      updateCartDrawerUI();
      closeModal('checkoutModal');
      showToast(`Order Confirmed via ${paymentMethod}! 🎉`);
      document.getElementById('checkoutForm').reset();
    } else {
      showToast(data.message || 'Checkout failed.');
    }
  } catch (err) {
    cart = [];
    saveCart();
    updateCartDrawerUI();
    closeModal('checkoutModal');
    showToast(`Order placed locally via ${paymentMethod}! (Demo Mode)`);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Confirm & Place Order';
  }
}

// ----------------- MODALS & AUTHENTICATION -----------------

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function switchAuthTab(mode) {
  currentAuthMode = mode;
  document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('tabRegister').classList.toggle('active', mode === 'register');
  document.getElementById('nameInputGroup').style.display = mode === 'register' ? 'block' : 'none';
  document.getElementById('authSubmitBtn').innerText = mode === 'login' ? 'Sign In' : 'Create Account';
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('authEmail').value;
  const password = document.getElementById('authPassword').value;
  const name = document.getElementById('authName').value || email.split('@')[0];

  const endpoint = currentAuthMode === 'login' ? '/api/auth/login' : '/api/auth/register';
  const body = currentAuthMode === 'login' ? { email, password } : { name, email, password };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();

    if (res.ok) {
      if (currentAuthMode === 'login') {
        localStorage.setItem('apex_token', data.token);
        localStorage.setItem('apex_user', JSON.stringify(data.user));
        renderAuthHeader();
        closeModal('authModal');
        showToast(`Welcome back, ${data.user.name || 'User'}!`);
      } else {
        showToast('Registration complete! Please sign in.');
        switchAuthTab('login');
      }
    } else {
      showToast(data.message || 'Authentication error.');
    }
  } catch (err) {
    showToast('Backend offline: Logged in locally (Demo mode)');
    localStorage.setItem('apex_token', 'mock_token_demo');
    localStorage.setItem('apex_user', JSON.stringify({ name: name || 'Demo User', email }));
    renderAuthHeader();
    closeModal('authModal');
  }
}

function renderAuthHeader() {
  const userJson = localStorage.getItem('apex_user');
  const container = document.getElementById('authContainer');
  if (!container) return;

  if (userJson) {
    const user = JSON.parse(userJson);
    container.innerHTML = `
      <div style="display:flex; align-items:center; gap: 8px;">
        <span style="font-size:0.85rem; font-weight:600;">Hi, ${user.name.split(' ')[0]}</span>
        <button class="btn btn-outline" style="padding:6px 10px;" onclick="handleLogout()">
          <i class="fa-solid fa-arrow-right-from-bracket"></i>
        </button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button class="btn btn-outline" onclick="openModal('authModal')">
        <i class="fa-regular fa-user"></i> <span>Sign In</span>
      </button>
    `;
  }
}

function handleLogout() {
  localStorage.removeItem('apex_token');
  localStorage.removeItem('apex_user');
  renderAuthHeader();
  showToast('Logged out successfully.');
}

// Toast notification helper
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#22c55e;"></i> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}