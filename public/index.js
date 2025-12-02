const products = [
  {
    id: 1,
    name: "Canon EOS R5",
    price: 3899.99,
    rating: 5,
    reviews: 342,
    image: "https://www.usa.canon.com/shop/p/eos-r5",
    badge: "Sale",
  },
  {
    id: 2,
    name: "Canon EOS R6 Mark II",
    price: 2499.99,
    rating: 5,
    reviews: 289,
    image: "https://www.usa.canon.com/shop/p/eos-r6-mark-ii",
    badge: "New",
  },
  {
    id: 3,
    name: "Sony A7 IV",
    price: 2499.99,
    rating: 5,
    reviews: 310,
    image: "https://electronics.sony.com/imaging/interchangeable-lens-cameras/ilce-7-series/ilce-7m4",
    badge: "Featured",
  },
  {
    id: 4,
    name: "Sony A7R V",
    price: 3899.99,
    rating: 5,
    reviews: 510,
    image: "https://electronics.sony.com/imaging/interchangeable-lens-cameras/ilce-7-series/ilce-7rm5",
    badge: "Premium",
  },
  {
    id: 5,
    name: "Sony A6400",
    price: 899.99,
    rating: 4,
    reviews: 211,
    image: "https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/ilce6400-b",
    badge: "Best Seller",
  },
  {
    id: 6,
    name: "Nikon Z6 II",
    price: 1999.99,
    rating: 4,
    reviews: 220,
    image: "https://www.nikonusa.com/en/nikon-products/product/mirrorless-cameras/z-6ii.html",
    badge: "Featured",
  },
  {
    id: 7,
    name: "Nikon Z7 II",
    price: 2999.99,
    rating: 5,
    reviews: 340,
    image: "https://www.nikonusa.com/en/nikon-products/product/mirrorless-cameras/z-7ii.html",
    badge: "Premium",
  },
  {
    id: 8,
    name: "Nikon Z50",
    price: 999.99,
    rating: 4,
    reviews: 200,
    image: "https://www.nikonusa.com/en/nikon-products/product/mirrorless-cameras/z-50.html",
    badge: "New",
  },
  {
    id: 9,
    name: "Fujifilm X-T4",
    price: 1699.99,
    rating: 5,
    reviews: 410,
    image: "https://fujifilm-x.com/en-us/products/cameras/xt4/",
    badge: "Best Seller",
  },
  {
    id: 10,
    name: "Fujifilm X-T5",
    price: 1799.99,
    rating: 5,
    reviews: 320,
    image: "https://fujifilm-x.com/en-us/products/cameras/xt5/",
    badge: "New",
  },
  {
    id: 11,
    name: "Fujifilm X100V",
    price: 1499.99,
    rating: 5,
    reviews: 890,
    image: "https://fujifilm-x.com/en-us/products/cameras/x100v/",
    badge: "Premium",
  },
  {
    id: 12,
    name: "Panasonic Lumix GH6",
    price: 2199.99,
    rating: 5,
    reviews: 330,
    image: "https://www.panasonic.com/global/consumer/lumix/gh6.html",
    badge: "Featured",
  },
  {
    id: 13,
    name: "Panasonic Lumix S5 II",
    price: 1999.99,
    rating: 4,
    reviews: 245,
    image: "https://www.panasonic.com/global/consumer/lumix/s5m2.html",
    badge: "Sale",
  },
  {
    id: 14,
    name: "Canon EOS RP",
    price: 999.99,
    rating: 4,
    reviews: 300,
    image: "https://www.usa.canon.com/shop/p/eos-rp",
    badge: "Featured",
  },
  {
    id: 15,
    name: "Canon EOS R3",
    price: 5999.99,
    rating: 5,
    reviews: 150,
    image: "https://www.usa.canon.com/shop/p/eos-r3",
    badge: "Premium",
  },
  {
    id: 16,
    name: "Sony ZV-E10",
    price: 799.99,
    rating: 5,
    reviews: 452,
    image: "https://electronics.sony.com/imaging/interchangeable-lens-cameras/all-interchangeable-lens-cameras/zve10-b",
    badge: "Vlogger",
  },
  {
    id: 17,
    name: "Nikon D850",
    price: 2999.99,
    rating: 5,
    reviews: 620,
    image: "https://www.nikonusa.com/en/nikon-products/product/dslr-cameras/d850.html",
    badge: "Best Seller",
  },
  {
    id: 18,
    name: "Canon EOS 90D",
    price: 1199.99,
    rating: 4,
    reviews: 350,
    image: "https://www.usa.canon.com/shop/p/eos-90d-ef-s-18-135mm-is-usm",
    badge: "Sale",
  },
  {
    id: 19,
    name: "Fujifilm GFX100S",
    price: 5999.99,
    rating: 5,
    reviews: 115,
    image: "https://fujifilm-x.com/en-us/products/cameras/gfx100s/",
    badge: "Premium",
  },
  {
    id: 20,
    name: "Panasonic Lumix LX100 II",
    price: 799.99,
    rating: 4,
    reviews: 132,
    image: "https://www.panasonic.com/global/consumer/lumix/lx100m2.html",
    badge: "Featured",
  }
];

function ShowProduct(product) {
  return `
   <div class="product-card">
            <div class="product-image-wrapper">
              <img
                src="${product.image}"
                alt="${product.image}"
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
