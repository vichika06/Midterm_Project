const products = [
  {
    id: 1,
    name: "Canon EOS R5",
    price: 3899.99,
    rating: 5,
    reviews: 342,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Canon+EOS+R5",
    badge: "Sale",
  },
  {
    id: 2,
    name: "Canon EOS R6 Mark II",
    price: 2499.99,
    rating: 5,
    reviews: 289,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Canon+R6+II",
    badge: "New",
  },
  {
    id: 3,
    name: "Sony A7 IV",
    price: 2499.99,
    rating: 5,
    reviews: 310,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Sony+A7+IV",
    badge: "Featured",
  },
  {
    id: 4,
    name: "Sony A7R V",
    price: 3899.99,
    rating: 5,
    reviews: 510,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Sony+A7R+V",
    badge: "Premium",
  },
  {
    id: 5,
    name: "Sony A6400",
    price: 899.99,
    rating: 4,
    reviews: 211,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Sony+A6400",
    badge: "Best Seller",
  },
  {
    id: 6,
    name: "Nikon Z6 II",
    price: 1999.99,
    rating: 4,
    reviews: 220,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Nikon+Z6+II",
    badge: "Featured",
  },
  {
    id: 7,
    name: "Nikon Z7 II",
    price: 2999.99,
    rating: 5,
    reviews: 340,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Nikon+Z7+II",
    badge: "Premium",
  },
  {
    id: 8,
    name: "Nikon Z50",
    price: 999.99,
    rating: 4,
    reviews: 200,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Nikon+Z50",
    badge: "New",
  },
  {
    id: 9,
    name: "Fujifilm X-T4",
    price: 1699.99,
    rating: 5,
    reviews: 410,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Fujifilm+X-T4",
    badge: "Best Seller",
  },
  {
    id: 10,
    name: "Fujifilm X-T5",
    price: 1799.99,
    rating: 5,
    reviews: 320,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Fujifilm+X-T5",
    badge: "New",
  },
  {
    id: 11,
    name: "Fujifilm X100V",
    price: 1499.99,
    rating: 5,
    reviews: 890,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Fujifilm+X100V",
    badge: "Premium",
  },
  {
    id: 12,
    name: "Panasonic Lumix GH6",
    price: 2199.99,
    rating: 5,
    reviews: 330,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Lumix+GH6",
    badge: "Featured",
  },
  {
    id: 13,
    name: "Panasonic Lumix S5 II",
    price: 1999.99,
    rating: 4,
    reviews: 245,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Lumix+S5+II",
    badge: "Sale",
  },
  {
    id: 14,
    name: "Canon EOS RP",
    price: 999.99,
    rating: 4,
    reviews: 300,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Canon+EOS+RP",
    badge: "Featured",
  },
  {
    id: 15,
    name: "Canon EOS R3",
    price: 5999.99,
    rating: 5,
    reviews: 150,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Canon+EOS+R3",
    badge: "Premium",
  },
  {
    id: 16,
    name: "Sony ZV-E10",
    price: 799.99,
    rating: 5,
    reviews: 452,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Sony+ZV-E10",
    badge: "Vlogger",
  },
  {
    id: 17,
    name: "Nikon D850",
    price: 2999.99,
    rating: 5,
    reviews: 620,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Nikon+D850",
    badge: "Best Seller",
  },
  {
    id: 18,
    name: "Canon EOS 90D",
    price: 1199.99,
    rating: 4,
    reviews: 350,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Canon+90D",
    badge: "Sale",
  },
  {
    id: 19,
    name: "Fujifilm GFX100S",
    price: 5999.99,
    rating: 5,
    reviews: 115,
    image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=Fujifilm+GFX100S",
    badge: "Premium",
  },
  {
    id: 20,
    name: "Panasonic Lumix LX100 II",
    price: 799.99,
    rating: 4,
    reviews: 132,
    image: "https://via.placeholder.com/400x400/34495e/ffffff?text=Lumix+LX100+II",
    badge: "Featured",
  },
];
function ShowProduct(product) {
  return `
   <div class="product-card">
            <div class="product-image-wrapper">
              <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
              />

              <!-- Optional badge -->
              ${
                product.badge
                  ? `<span class="product-badge">${product.badge}</span>`
                  : ""
              }

              <button class="add-to-cart-btn" aria-label="Add to cart">
                <i class="fa-solid fa-cart-arrow-down"></i>
              </button>
            </div>

            <div class="product-info">
              <h3 class="product-name">${product.name}</h3>

              <div class="product-rating">
                <div class="stars">★★★★☆</div>
                <span class="product-reviews">(120)</span>
              </div>

              <div class="product-pricing">
                ${
                  product.price
                    ? `<span class="product-price">${product.price}</span>`
                    : " "
                }
                ${
                  product.originalPrice
                    ? `<span class="product-original-price">${product.originalPrice}</span>`
                    : ""
                }
              </div>
            </div>
          </div>

  `;
}


function loadProducts() {
  const productGrid = document.getElementById("productsGrid");

  if (productGrid) {
    productGrid.innerHTML = products
      .slice(0, 6)   // show first 6 items
      .map(product => ShowProduct(product))
      .join("");
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
});




// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-mobile .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("active");
    });
  });
}
