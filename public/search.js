// Search function
function search(productsList, searchTerm) {
  if (!searchTerm || !searchTerm.trim()) {
    return [];
  }
  return productsList.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}

function loadProducts() {
  const productGrid = document.getElementById("productsGrid");
  if (productGrid) {
    productGrid.innerHTML = products
      .map((product) => ShowProduct(product))
      .join("");
  }
}

// Show search modal with results
function showSearchModal(searchedProducts) {
  const modal = document.getElementById("searchModal");
  const modalBody = document.getElementById("searchModalBody");
  const resultCount = document.getElementById("searchResultCount");

  if (searchedProducts.length === 0) {
    modalBody.innerHTML = `
      <div class="search-no-results">
        <div class="search-no-results-icon">
          <i class="fa-solid fa-inbox"></i>
        </div>
        <h3 class="search-no-results-title">No Products Found</h3>
        <p class="search-no-results-text">Try adjusting your search terms</p>
      </div>
    `;
    resultCount.textContent = "No results found";
  } else {
    resultCount.textContent = `Found ${searchedProducts.length} product${
      searchedProducts.length > 1 ? "s" : ""
    }`;
    modalBody.innerHTML = searchedProducts
      .map(
        (product) => `
      <div class="search-product-item">
        <img src="${product.image}" alt="${
          product.name
        }" class="search-product-image" />
        <div class="search-product-details">
          ${
            product.badge
              ? `<span class="search-product-badge">${product.badge}</span>`
              : ""
          }
          <div class="search-product-name">${product.name}</div>
          <div class="search-product-price">
            $${product.price}
            ${
              product.originalPrice
                ? `<span class="search-product-original-price">$${product.originalPrice}</span>`
                : ""
            }
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  modal.classList.add("active");
}

// Close search modal
function closeSearchModal() {
  const modal = document.getElementById("searchModal");
  modal.classList.remove("active");
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();

  const searchInput = document.querySelector("#searchBox input");
  const searchIcon = document.getElementById("searchIcon");
  const searchBox = document.getElementById("searchBox");

  // Search when clicking search icon
  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", () => {
      const searchTerm = searchInput.value;
      if (searchTerm.trim()) {
        const searchedProducts = search(products, searchTerm);
        showSearchModal(searchedProducts);
      }
    });

    // Search on Enter key
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const searchTerm = e.target.value;
        if (searchTerm.trim()) {
          const searchedProducts = search(products, searchTerm);
          showSearchModal(searchedProducts);
        }
      }
    });
  }

//   // Close modal when clicking outside
//   document.getElementById("searchModal").addEventListener("click", (e) => {
//     if (e.target.id === "searchModal") {
//       closeSearchModal();
//     }
//   });



  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("active");
    });

    document.querySelectorAll(".nav-mobile .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("active");
      });
    });
  }
});
