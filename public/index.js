const assets = [
  "assets/2b1f6cdecc2c05ebf6694bc8260f4ddc.jpg",
  "assets/bg2.jpg",
  "assets/bg3.jpg",
  "assets/fujixt5.jpg",
  "assets/leicam11.jpg",
  "assets/nikonz9.jpg",
  "assets/olympusom1.jpg",
  "assets/sonya7iv.jpg"
];

const products = [
  {
    id: 1,
    name: "Canon EOS R5",
    price: 3899.99,
    rating: 5,
    reviews: 128,
    image: assets[0],
    badge: "Sale",
  },
  {
    id: 2,
    name: "Canon EOS R6 Mark II",
    price: 2499.99,
    rating: 5,
    reviews: 220,
    image: assets[1],
    badge: "New",
  },
  {
    id: 3,
    name: "Sony A7 IV",
    price: 2499.99,
    rating: 4,
    reviews: 190,
    image: assets[2],
    badge: "Featured",
  },
  {
    id: 4,
    name: "Sony A7R V",
    price: 3899.99,
    rating: 5,
    reviews: 128,
    image: assets[3],
    badge: "Premium",
  },
  {
    id: 5,
    name: "Sony A6400",
    price: 899.99,
    rating: 4,
    reviews: 320,
    image: assets[4],
    badge: "Best Seller",
  },
  {
    id: 6,
    name: "Nikon Z6 II",
    price: 1999.99,
    rating: 4,
    reviews: 124,
    image: assets[5],
    badge: "Featured",
  },
  {
    id: 7,
    name: "Nikon Z7 II",
    price: 2999.99,
    rating: 5,
    reviews: 160,
    image: assets[6],
    badge: "Premium",
  },
  {
    id: 8,
    name: "Nikon Z50",
    price: 999.99,
    rating: 4,
    reviews: 230,
    image: assets[7],
    badge: "New",
  },
  {
    id: 9,
    name: "Fujifilm X-T4",
    price: 1699.99,
    rating: 4,
    reviews: 210,
    image: assets[0],
    badge: "Best Seller",
  },
  {
    id: 10,
    name: "Fujifilm X-T5",
    price: 1799.99,
    rating: 5,
    reviews: 198,
    image: assets[1],
    badge: "New",
  },
  {
    id: 11,
    name: "Fujifilm X100V",
    price: 1499.99,
    rating: 5,
    reviews: 450,
    image: assets[2],
    badge: "Premium",
  },
  {
    id: 12,
    name: "Panasonic Lumix GH5",
    price: 2199.99,
    rating: 4,
    reviews: 188,
    image: assets[3],
    badge: "Featured",
  },
  {
    id: 13,
    name: "Canon EOS 90D",
    price: 1199.99,
    rating: 4,
    reviews: 350,
    image: assets[4],
    badge: "Sale",
  },
  {
    id: 14,
    name: "Canon EOS Rebel T8i",
    price: 899.99,
    rating: 4,
    reviews: 290,
    image: assets[5],
    badge: "New",
  },
  {
    id: 15,
    name: "Fujifilm GFX100S",
    price: 5999.99,
    rating: 5,
    reviews: 115,
    image: assets[6],
    badge: "Premium",
  },
  {
    id: 16,
    name: "Leica M11",
    price: 8999.99,
    rating: 5,
    reviews: 80,
    image: assets[7],
    badge: "Premium",
  },
  {
    id: 17,
    name: "Olympus OM-1",
    price: 2199.99,
    rating: 4,
    reviews: 145,
    image: assets[0],
    badge: "Featured",
  },
  {
    id: 18,
    name: "Sony A7 IV Kit",
    price: 2799.99,
    rating: 5,
    reviews: 210,
    image: assets[1],
    badge: "Sale",
  },
  {
    id: 19,
    name: "Canon EOS R10",
    price: 1099.99,
    rating: 4,
    reviews: 200,
    image: assets[2],
    badge: "New",
  },
  {
    id: 20,
    name: "Pentax K-3 Mark III",
    price: 1999.99,
    rating: 4,
    reviews: 90,
    image: assets[3],
    badge: "Featured",
  }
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

             <button class="add-to-cart-btn addCartBtn"  aria-label="Add to cart"  data-id="${product.id}">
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
      .slice(0, 6) 
      .map(product => ShowProduct(product))
      .join("");
  }
}

const cart = []; // just store in memory

let cartCount = 0;
function setupAddToCart() {
  const buttons = document.querySelectorAll(".addCartBtn");
  const cartBadge = document.querySelector(".cart-badge");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      cartCount++;
      cartBadge.textContent = cartCount;
    });
  });
}



document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  updateCartBadge();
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
