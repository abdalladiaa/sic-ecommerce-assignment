const productsGrid = document.getElementById("products-grid");
const categoryFilter = document.getElementById("category-filter");
const ratingFilter = document.getElementById("rating-filter");
const priceSort = document.getElementById("price-sort");
const searchInput = document.getElementById("search-input");

let products = [
  {
    id: 1,
    productName: "Nike Air Max 270",
    productImage: "./assets/products/nike-air-max.jpg",
    productRating: 4.8,
    productCategory: "Shoes",
    productPrice: 3200,
  },
  {
    id: 2,
    productName: "Classic Oversized T-Shirt",
    productImage: "./assets/products/oversized-tshirt.jpg",
    productRating: 4.6,
    productCategory: "Clothes",
    productPrice: 650,
  },
  {
    id: 3,
    productName: "Premium Hoodie",
    productImage: "./assets/products/hoodie.jpg",
    productRating: 4.9,
    productCategory: "Clothes",
    productPrice: 1200,
  },
  {
    id: 4,
    productName: "Adidas Ultraboost",
    productImage: "./assets/products/adidas-ultraboost.jpg",
    productRating: 4.7,
    productCategory: "Shoes",
    productPrice: 4500,
  },
  {
    id: 5,
    productName: "Leather Backpack",
    productImage: "./assets/products/leather-backpack.jpg",
    productRating: 4.5,
    productCategory: "Bags",
    productPrice: 1800,
  },
  {
    id: 6,
    productName: "Classic Denim Jacket",
    productImage: "./assets/products/denim-jacket.jpg",
    productRating: 4.6,
    productCategory: "Clothes",
    productPrice: 1500,
  },
  {
    id: 7,
    productName: "Smart Watch Pro",
    productImage: "./assets/products/smart-watch.jpg",
    productRating: 4.8,
    productCategory: "Electronics",
    productPrice: 2800,
  },
  {
    id: 8,
    productName: "Wireless Headphones",
    productImage: "./assets/products/headphones.jpg",
    productRating: 4.7,
    productCategory: "Electronics",
    productPrice: 2200,
  },
  {
    id: 9,
    productName: "Classic Baseball Cap",
    productImage: "./assets/products/cap.jpg",
    productRating: 4.4,
    productCategory: "Accessories",
    productPrice: 450,
  },
  {
    id: 10,
    productName: "Minimalist Watch",
    productImage: "./assets/products/minimal-watch.jpg",
    productRating: 4.6,
    productCategory: "Accessories",
    productPrice: 1750,
  },
  {
    id: 11,
    productName: "Running Sneakers",
    productImage: "./assets/products/running-sneakers.jpg",
    productRating: 4.8,
    productCategory: "Shoes",
    productPrice: 2400,
  },
  {
    id: 12,
    productName: "Cotton Polo Shirt",
    productImage: "./assets/products/polo-shirt.jpg",
    productRating: 4.5,
    productCategory: "Clothes",
    productPrice: 800,
  },
  {
    id: 13,
    productName: "Canvas Tote Bag",
    productImage: "./assets/products/tote-bag.jpg",
    productRating: 4.3,
    productCategory: "Bags",
    productPrice: 550,
  },
  {
    id: 14,
    productName: "Bluetooth Speaker",
    productImage: "./assets/products/bluetooth-speaker.jpg",
    productRating: 4.7,
    productCategory: "Electronics",
    productPrice: 1350,
  },
  {
    id: 15,
    productName: "Classic Sunglasses",
    productImage: "./assets/products/sunglasses.jpg",
    productRating: 4.5,
    productCategory: "Accessories",
    productPrice: 900,
  },
  {
    id: 16,
    productName: "Cargo Pants",
    productImage: "./assets/products/cargo-pants.jpg",
    productRating: 4.6,
    productCategory: "Clothes",
    productPrice: 1100,
  },
  {
    id: 17,
    productName: "Travel Backpack",
    productImage: "./assets/products/travel-backpack.jpg",
    productRating: 4.8,
    productCategory: "Bags",
    productPrice: 2100,
  },
  {
    id: 18,
    productName: "Mechanical Keyboard",
    productImage: "./assets/products/mechanical-keyboard.jpg",
    productRating: 4.9,
    productCategory: "Electronics",
    productPrice: 1900,
  },
  {
    id: 19,
    productName: "Leather Wallet",
    productImage: "./assets/products/wallet.jpg",
    productRating: 4.6,
    productCategory: "Accessories",
    productPrice: 700,
  },
  {
    id: 20,
    productName: "Basic Sweatshirt",
    productImage: "./assets/products/sweatshirt.jpg",
    productRating: 4.5,
    productCategory: "Clothes",
    productPrice: 950,
  },
];

function displayProducts(targetProducts) {
  productsGrid.innerHTML = "";

  targetProducts.forEach((product) => {
    productsGrid.innerHTML += `
      <article class="product-card">

        <div class="product-image">
          <img
            src="${product.productImage}"
            alt="${product.productName}"
          />

          <span class="product-rating">
            <i class="fa-solid fa-star"></i>
            ${product.productRating}
          </span>
        </div>

        <div class="product-info">

          <h3>${product.productName}</h3>

          <div class="product-meta">
            <span>${product.productCategory}</span>
            <span>•</span>
            <span>${product.productPrice} EGP</span>
          </div>

          <button
            class="btn primary-btn add-to-cart"
            data-id="${product.id}"
          >
            Add to Cart
          </button>

        </div>
      </article>
    `;
  });
}
displayProducts(products);

function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;
  const ratingValue = ratingFilter.value;
  const priceValue = priceSort.value;

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.productName
      .toLowerCase()
      .includes(searchValue);

    const matchesCategory =
      categoryValue === "all" || product.productCategory === categoryValue;

    const matchesRating =
      ratingValue === "all" || product.productRating === ratingValue;
    console.log(matchesCategory);

    return matchesSearch && matchesCategory && matchesRating;
  });
  if (priceValue === "low-high") {
    filteredProducts.sort((a, b) => a.productPrice - b.productPrice);
  }

  if (priceValue === "high-low") {
    filteredProducts.sort((a, b) => b.productPrice - a.productPrice);
  }
  displayProducts(filteredProducts);
}

categoryFilter.addEventListener("change", filterProducts);
ratingFilter.addEventListener("change", filterProducts);
priceSort.addEventListener("change", filterProducts);
searchInput.addEventListener("input", filterProducts);
