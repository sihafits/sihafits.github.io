// உங்கள் Sri Lanka WhatsApp Number
const WHATSAPP_NUMBER = "94772362811";

// ஒவ்வொரு பொருளுக்கும் 10 படங்கள் வரை (images array) கொடுக்கப்பட்டுள்ளது.
// உங்கள் 'image' ஃபோல்டரில் அதே பெயர்களில் படங்களை வைக்கவும்.
const products = [
  // ===== NEWBORN COLLECTION =====
  {
    name: "Bodysuit - Single Piece",
    category: "newborn",
    price: 1250,
    oldPrice: 1550,
    size: "Newborn / 0-6M",
    desc: "Customized Baby Bodysuit with Your Baby's Name",
    images: [
      "image/bodysuit_single_1.jpg", "image/bodysuit_single_2.jpg",
      "image/bodysuit_single_3.jpg", "image/bodysuit_single_4.jpg",
      "image/bodysuit_single_5.jpg", "image/bodysuit_single_6.jpg",
      "image/bodysuit_single_7.jpg", "image/bodysuit_single_8.jpg",
      "image/bodysuit_single_9.jpg", "image/bodysuit_single_10.jpg"
    ]
  },
  {
    name: "Bodysuit - 2 Pcs Set",
    category: "newborn",
    price: 1750,
    oldPrice: 1950,
    size: "Newborn / 0-6M",
    desc: "Set Includes: Customized Bodysuit & Leggings",
    images: [
      "image/bodysuit_2pcs_1.jpg", "image/bodysuit_2pcs_2.jpg",
      "image/bodysuit_2pcs_3.jpg", "image/bodysuit_2pcs_4.jpg",
      "image/bodysuit_2pcs_5.jpg", "image/bodysuit_2pcs_6.jpg",
      "image/bodysuit_2pcs_7.jpg", "image/bodysuit_2pcs_8.jpg",
      "image/bodysuit_2pcs_9.jpg", "image/bodysuit_2pcs_10.jpg"
    ]
  },
  {
    name: "Bodysuit - 3 Pcs Set",
    category: "newborn",
    price: 2350,
    oldPrice: 2650,
    size: "Newborn / 0-6M",
    desc: "Set Includes: Customized Bodysuit, Pants & Headband",
    images: [
      "image/bodysuit_3pcs_1.jpg", "image/bodysuit_3pcs_2.jpg",
      "image/bodysuit_3pcs_3.jpg", "image/bodysuit_3pcs_4.jpg",
      "image/bodysuit_3pcs_5.jpg", "image/bodysuit_3pcs_6.jpg",
      "image/bodysuit_3pcs_7.jpg", "image/bodysuit_3pcs_8.jpg",
      "image/bodysuit_3pcs_9.jpg", "image/bodysuit_3pcs_10.jpg"
    ]
  },
  {
    name: "Bodysuit - 4 Pcs Set",
    category: "newborn",
    price: 2750,
    oldPrice: 3150,
    size: "Newborn / 0-6M",
    desc: "Full Customized Baby Gift Set",
    images: [
      "image/bodysuit_4pcs_1.jpg", "image/bodysuit_4pcs_2.jpg",
      "image/bodysuit_4pcs_3.jpg", "image/bodysuit_4pcs_4.jpg",
      "image/bodysuit_4pcs_5.jpg", "image/bodysuit_4pcs_6.jpg",
      "image/bodysuit_4pcs_7.jpg", "image/bodysuit_4pcs_8.jpg",
      "image/bodysuit_4pcs_9.jpg", "image/bodysuit_4pcs_10.jpg"
    ]
  },
  {
    name: "Sleepsuit - Single Piece",
    category: "newborn",
    price: 1750,
    oldPrice: 2100,
    size: "Newborn / 0-12M",
    desc: "Customized Baby Sleepsuit",
    images: [
      "image/sleepsuit_1_1.jpg", "image/sleepsuit_1_2.jpg",
      "image/sleepsuit_1_3.jpg", "image/sleepsuit_1_4.jpg",
      "image/sleepsuit_1_5.jpg", "image/sleepsuit_1_6.jpg",
      "image/sleepsuit_1_7.jpg", "image/sleepsuit_1_8.jpg",
      "image/sleepsuit_1_9.jpg", "image/sleepsuit_1_10.jpg"
    ]
  },
  {
    name: "Sleepsuit - 2 Pcs Set",
    category: "newborn",
    price: 2250,
    oldPrice: 2550,
    size: "Newborn / 0-12M",
    desc: "Set Includes: Customized Sleepsuit & Accessories",
    images: [
      "image/sleepsuit_2_1.jpg", "image/sleepsuit_2_2.jpg",
      "image/sleepsuit_2_3.jpg", "image/sleepsuit_2_4.jpg",
      "image/sleepsuit_2_5.jpg", "image/sleepsuit_2_6.jpg",
      "image/sleepsuit_2_7.jpg", "image/sleepsuit_2_8.jpg",
      "image/sleepsuit_2_9.jpg", "image/sleepsuit_2_10.jpg"
    ]
  },
  {
    name: "Sleepsuit - 3 Pcs Set",
    category: "newborn",
    price: 2750,
    oldPrice: 3100,
    size: "Newborn / 0-12M",
    desc: "Premium 3 Piece Sleepsuit Set",
    images: [
      "image/sleepsuit_3_1.jpg", "image/sleepsuit_3_2.jpg",
      "image/sleepsuit_3_3.jpg", "image/sleepsuit_3_4.jpg",
      "image/sleepsuit_3_5.jpg", "image/sleepsuit_3_6.jpg",
      "image/sleepsuit_3_7.jpg", "image/sleepsuit_3_8.jpg",
      "image/sleepsuit_3_9.jpg", "image/sleepsuit_3_10.jpg"
    ]
  },
  {
    name: "Bodysuit With Skirt - 2 Pcs",
    category: "newborn",
    price: 2950,
    oldPrice: 3350,
    size: "0-12M",
    desc: "Customized Bodysuit with Tutu Skirt",
    images: [
      "image/skirt_2pcs_1.jpg", "image/skirt_2pcs_2.jpg",
      "image/skirt_2pcs_3.jpg", "image/skirt_2pcs_4.jpg",
      "image/skirt_2pcs_5.jpg", "image/skirt_2pcs_6.jpg",
      "image/skirt_2pcs_7.jpg", "image/skirt_2pcs_8.jpg",
      "image/skirt_2pcs_9.jpg", "image/skirt_2pcs_10.jpg"
    ]
  },
  {
    name: "Bodysuit With Skirt, Headband",
    category: "newborn",
    price: 3150,
    oldPrice: 3550,
    size: "0-12M",
    desc: "Customized Bodysuit, Skirt & Headband Set",
    images: [
      "image/skirt_hb_1.jpg", "image/skirt_hb_2.jpg",
      "image/skirt_hb_3.jpg", "image/skirt_hb_4.jpg",
      "image/skirt_hb_5.jpg", "image/skirt_hb_6.jpg",
      "image/skirt_hb_7.jpg", "image/skirt_hb_8.jpg",
      "image/skirt_hb_9.jpg", "image/skirt_hb_10.jpg"
    ]
  },
  {
    name: "Bodysuit with Skirt - 4 Pcs Set",
    category: "newborn",
    price: 3750,
    oldPrice: 4100,
    size: "0-12M",
    desc: "Complete Customized Party Set",
    images: [
      "image/skirt_4pcs_1.jpg", "image/skirt_4pcs_2.jpg",
      "image/skirt_4pcs_3.jpg", "image/skirt_4pcs_4.jpg",
      "image/skirt_4pcs_5.jpg", "image/skirt_4pcs_6.jpg",
      "image/skirt_4pcs_7.jpg", "image/skirt_4pcs_8.jpg",
      "image/skirt_4pcs_9.jpg", "image/skirt_4pcs_10.jpg"
    ]
  },
  {
    name: "12 Month Milestone Set",
    category: "newborn",
    price: 10500,
    oldPrice: 13500,
    size: "0-12 Months",
    desc: "Customize with Your Baby's Monthly Photos",
    images: [
      "image/milestone_1.jpg", "image/milestone_2.jpg",
      "image/milestone_3.jpg", "image/milestone_4.jpg",
      "image/milestone_5.jpg", "image/milestone_6.jpg",
      "image/milestone_7.jpg", "image/milestone_8.jpg",
      "image/milestone_9.jpg", "image/milestone_10.jpg"
    ]
  },

  // ===== KIDS COLLECTION =====
  {
    name: "Kids T-Shirt (Customize)",
    category: "kids",
    price: 1650,
    oldPrice: 1950,
    size: "2-4Y / 4-6Y / 6-8Y",
    desc: "Custom Printed Kids T-Shirt",
    images: [
      "image/kids_tshirt_1.jpg", "image/kids_tshirt_2.jpg",
      "image/kids_tshirt_3.jpg", "image/kids_tshirt_4.jpg",
      "image/kids_tshirt_5.jpg", "image/kids_tshirt_6.jpg",
      "image/kids_tshirt_7.jpg", "image/kids_tshirt_8.jpg",
      "image/kids_tshirt_9.jpg", "image/kids_tshirt_10.jpg"
    ]
  },
  {
    name: "T-Shirt With Skirt - 2 PCS",
    category: "kids",
    price: 3350,
    oldPrice: 3750,
    size: "2-8Y",
    desc: "Customized T-Shirt & Skirt Set for Girls",
    images: [
      "image/kids_skirt_1.jpg", "image/kids_skirt_2.jpg",
      "image/kids_skirt_3.jpg", "image/kids_skirt_4.jpg",
      "image/kids_skirt_5.jpg", "image/kids_skirt_6.jpg",
      "image/kids_skirt_7.jpg", "image/kids_skirt_8.jpg",
      "image/kids_skirt_9.jpg", "image/kids_skirt_10.jpg"
    ]
  },

  // ===== ADULTS / WOMEN / MEN / COUPLES =====
  {
    name: "Cute Ladies Regular Fit T-Shirt",
    category: "adults",
    price: 1490,
    oldPrice: 1690,
    size: "S / M / L / XL",
    desc: "Which vibe are you today? Soft Cotton Regular Fit",
    images: [
      "image/ladies_regular_1.jpg", "image/ladies_regular_2.jpg",
      "image/ladies_regular_3.jpg", "image/ladies_regular_4.jpg",
      "image/ladies_regular_5.jpg", "image/ladies_regular_6.jpg",
      "image/ladies_regular_7.jpg", "image/ladies_regular_8.jpg",
      "image/ladies_regular_9.jpg", "image/ladies_regular_10.jpg"
    ]
  },
  {
    name: "Self Love Printed Oversized",
    category: "adults",
    price: 1590,
    oldPrice: 1790,
    size: "M / L / XL / XXL",
    desc: "Premium Oversized Streetwear Tee",
    images: [
      "image/oversized_selflove_1.jpg", "image/oversized_selflove_2.jpg",
      "image/oversized_selflove_3.jpg", "image/oversized_selflove_4.jpg",
      "image/oversized_selflove_5.jpg", "image/oversized_selflove_6.jpg",
      "image/oversized_selflove_7.jpg", "image/oversized_selflove_8.jpg",
      "image/oversized_selflove_9.jpg", "image/oversized_selflove_10.jpg"
    ]
  },
  {
    name: "Oversized Car Edition T-Shirt",
    category: "adults",
    price: 1950,
    oldPrice: 2150,
    size: "M / L / XL / XXL",
    desc: "Premium Oversized Car Edition",
    images: [
      "image/oversized_car_1.jpg", "image/oversized_car_2.jpg",
      "image/oversized_car_3.jpg", "image/oversized_car_4.jpg",
      "image/oversized_car_5.jpg", "image/oversized_car_6.jpg",
      "image/oversized_car_7.jpg", "image/oversized_car_8.jpg",
      "image/oversized_car_9.jpg", "image/oversized_car_10.jpg"
    ]
  },
  {
    name: "Oversized Streetwear T-Shirt",
    category: "adults",
    price: 1850,
    oldPrice: 0,
    size: "M / L / XL / XXL",
    desc: "Premium Oversized T-Shirts Collection",
    images: [
      "image/oversized_street_1.jpg", "image/oversized_street_2.jpg",
      "image/oversized_street_3.jpg", "image/oversized_street_4.jpg",
      "image/oversized_street_5.jpg", "image/oversized_street_6.jpg",
      "image/oversized_street_7.jpg", "image/oversized_street_8.jpg",
      "image/oversized_street_9.jpg", "image/oversized_street_10.jpg"
    ]
  },
  {
    name: "Set of 2 💕 Couple Collection",
    category: "adults",
    price: 3350,
    oldPrice: 0,
    size: "Couple Pack (M/L/XL)",
    desc: "Islandwide Delivery Free 🚚",
    images: [
      "image/couple_1.jpg", "image/couple_2.jpg",
      "image/couple_3.jpg", "image/couple_4.jpg",
      "image/couple_5.jpg", "image/couple_6.jpg",
      "image/couple_7.jpg", "image/couple_8.jpg",
      "image/couple_9.jpg", "image/couple_10.jpg"
    ]
  }
];

const grid = document.getElementById("products");

function render(cat) {
  grid.innerHTML = "";
  const list = cat === "all"
    ? products
    : products.filter(p => p.category === cat);

  list.forEach(p => {
    const realIndex = products.indexOf(p);
    const count = p.images ? p.images.length : 1;
    const mainImg = (p.images && p.images[0]) ? p.images[0] : "image/logo.jpg.jpeg";
    const msg = `Hello SIHAFITS, I want to order: ${p.name} (${p.size}) - LKR ${p.price}`;
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="card-img-wrap" onclick="openProductModal(${realIndex})">
        <img src="${mainImg}" alt="${p.name}" loading="lazy" onerror="this.src='image/logo.jpg.jpeg'">
        <span class="photo-badge">📷 ${count} Photos</span>
      </div>
      <h3>${p.name}</h3>
      <p class="price">LKR ${p.price.toLocaleString()} ${p.oldPrice ? `<span class="old-price">LKR ${p.oldPrice.toLocaleString()}</span>` : ""}</p>
      <p class="size">Size: ${p.size}</p>
      <div class="card-actions">
        <button class="view-btn" onclick="openProductModal(${realIndex})">View ${count} Photos</button>
        <a class="btn" href="${link}" target="_blank">WhatsApp Order</a>
      </div>
    `;
    grid.appendChild(div);
  });
}

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.cat);
  });
});

render("all");