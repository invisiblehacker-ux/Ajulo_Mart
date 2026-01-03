const products = [
  { id: 1, name: "Wireless AirPods Pro", price: 18500, image: "https://www.epic.com.mt/wp-content/uploads/2023/03/AirPods_Pro_2nd-Gen-1.png" },
  { id: 2, name: "Smart Watch Series 6", price: 28000, image: "https://tse1.mm.bing.net/th/id/OIP.Kwv61ItA_X8gDOoifa3JkAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, name: "20000mAh Power Bank", price: 14500, image: "https://www.electrozenata.ma/wp-content/uploads/2022/11/Power-Bank-20000mAh-Baseus-USB-C-PD-20W-Quick-Charge-4.0-.webp" },
  { id: 4, name: "Fast USB-C Charger", price: 6500, image: "https://m.media-amazon.com/images/I/81XA5DSMmAL._AC_.jpg" },
  { id: 5, name: "Shockproof Phone Case", price: 3500, image: "https://tse2.mm.bing.net/th/id/OIP.b8uWN0J5nLxNb8z_2ehVFwHaIC?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 6, name: "Headset", price: 12000, image: "https://cdn.pixabay.com/photo/2023/10/12/13/05/headphones-8310796_1280.jpg" },
  { id: 7, name: "MP3 Player", price: 7500, image: "https://www.pngall.com/wp-content/uploads/4/Portable-Speaker-PNG-File.png" },
  { id: 8, name: "Mini Speakers", price: 9500, image: "https://m.media-amazon.com/images/I/71RQ3SYE3JL.jpg" },
  { id: 9, name: "Wi-Fi Router", price: 18000, image: "https://tse2.mm.bing.net/th/id/OIP.O1Ksa8byqNQo6DnolPgOdAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 10, name: "Wireless Mouse", price: 5000, image: "https://i5.walmartimages.com/asr/fe47a4ab-5ecc-414f-ae49-6c7a2669e11b_1.42489ef0e331c97f5252d7fc211303a1.jpeg" },
  { id: 11, name: "Wireless Keyboard", price: 6000, image: "https://m.media-amazon.com/images/I/71A0jWS7IxL.jpg" }
];

let cart = [];
const grid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");

// Render products dynamically
function renderProducts() {
  grid.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p class="price">₦${product.price.toLocaleString()}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

// Initial render
renderProducts();

// Add to cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  cartCount.textContent = cart.length;
}

// WhatsApp checkout
document.querySelector(".whatsapp").onclick = () => {
  if(cart.length === 0){
    alert("Your cart is empty");
    return;
  }
  let message = "Hello AjuloMart, I want to order:%0A";
  cart.forEach(i => {
    message += `- ${i.name} (₦${i.price})%0A`;
  });
  window.open("https://wa.me/2349127613747?text=" + message, "_blank");
};
