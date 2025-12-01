const products = [
  {
    id:1,
    name: "Canon EOS R5",
    price: 3899.99,
    originalPrice: 4299.99,
    rating: 5,
    reviews: 342,
    image: "/assets/2b1f6cdecc2c05ebf6694bc8260f4ddc.jpg",
    badge: "Sale",
  },
  {
     id:2,
    name: "Sony A7 IV",
    price: 2499.99,
    rating: 5,
    reviews: 289,
    image: "/assets/sonya7iv.jpg",
    badge: "New",
  },
  {
     id:3,
    name: "Nikon Z9",
    price: 5499.99,
    rating: 5,
    reviews: 156,
    image: "/assets/nikonz9.jpg",
  },
  {
     id:4,
    name: "Fujifilm X-T5",
    price: 1699.99,
    rating: 4,
    reviews: 218,
    image: "/assets/fujixt5.jpg",
  },
  {
     id:5,
    name: "Leica M11",
    price: 8995.99,
    rating: 5,
    reviews: 87,
    image: "/assets/leicam11.jpg",
    badge: "Premium",
  },
  {
     id:6,
    name: "Olympus OM-1",
    price: 2199.99,
    rating: 4,
    reviews: 134,
    image: "/assets/olympusom1.jpg",
  },
];

function ShowProduct(product) {
  return `
   <div class="product-card">
            <div class="product-image-wrapper">
              <img
                src="${product.image}"
                alt="Product Name"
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

function search(pro , search){

}

function loadProducts() {
  const productGrid = document.getElementById("productsGrid");
  if (productsGrid) {
    productGrid.innerHTML = products
      .map((product) => ShowProduct(product))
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
