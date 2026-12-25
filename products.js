// உங்கள் Sri Lanka WhatsApp Number
const WHATSAPP_NUMBER = "94772362811";

const products = [
  // ===== 1. NEWBORN COLLECTION (Images Added) =====
  {
    name: "Bodysuit - Single Piece",
    category: "newborn",
    price: 1250,
    oldPrice: 1550,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/bodysuit_single_1.jpg",
      "image/bodysuit_single_2.jpg",
      "image/bodysuit_single_3.jpg"
    ]
  },
  {
    name: "Bodysuit - 2 Pcs Set",
    category: "newborn",
    price: 1750,
    oldPrice: 1950,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Bodysuit & Customized Hat. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/bodysuit_2pcs_1.jpg",
      "image/bodysuit_2pcs_2.jpg",
      "image/bodysuit_2pcs_3.jpg",
      "image/bodysuit_2pcs_4.jpg"
    ]
  },
  {
    name: "Bodysuit - 3 Pcs Set",
    category: "newborn",
    price: 2350,
    oldPrice: 2650,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Bodysuit, Customized Hat & Pair of Customized Booties. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/bodysuit_3pcs_1.jpg",
      "image/bodysuit_3pcs_2.jpg",
      "image/bodysuit_3pcs_3.jpg",
      "image/bodysuit_3pcs_4.jpg"
    ]
  },
  {
    name: "Bodysuit - 4 Pcs Set",
    category: "newborn",
    price: 2750,
    oldPrice: 3150,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Bodysuit, Customized Hat, Pair of Customized Mittens & Pair of Customized Booties. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/bodysuit_4pcs_1.jpg",
      "image/bodysuit_4pcs_2.jpg",
      "image/bodysuit_4pcs_3.jpg",
      "image/bodysuit_4pcs_4.jpg"
    ]
  },
  {
    name: "Sleepsuit - Single Piece",
    category: "newborn",
    price: 1750,
    oldPrice: 2100,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Sleepsuit. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/sleepsuit_1_1.jpg",
      "image/sleepsuit_1_2.jpg",
      "image/sleepsuit_1_3.jpg"
    ]
  },
  {
    name: "Sleepsuit - 2 Pcs Set",
    category: "newborn",
    price: 2250,
    oldPrice: 2550,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Sleepsuit & Customized Hat. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/sleepsuit_2_1.jpg",
      "image/sleepsuit_2_2.jpg",
      "image/sleepsuit_2_3.jpg",
      "image/sleepsuit_2_4.jpg"
    ]
  },
  {
    name: "Sleepsuit - 3 Pcs Set",
    category: "newborn",
    price: 2750,
    oldPrice: 3100,
    size: "Newborn / 0–3M / 3–6M / 6–9M / 9–12M",
    desc: "Set Includes: Customized Sleepsuit, Customized Hat & Customized Mittens. Please share your baby's name, age (months/years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/sleepsuit_3_1.jpg",
      "image/sleepsuit_3_2.jpg",
      "image/sleepsuit_3_3.jpg",
      "image/sleepsuit_3_4.jpg"
    ]
  },

  // ===== 2. KIDS COLLECTION (Images Added) =====
  {
    name: "Kids T-Shirt (Customize)",
    category: "kids",
    price: 1650,
    oldPrice: 1850,
    size: "2–4Y / 4–6Y / 6–8Y / 8–10Y",
    desc: "Custom Printed Kids T-Shirt. Please share your child's name, age (years), and your design idea or reference image to proceed with your order. ✨",
    images: [
      "image/kids_tshirt_1.jpg",
      "image/kids_tshirt_2.jpg",
      "image/kids_tshirt_3.jpg"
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