let allProducts = [];
let cartItems = [];

const getProducts = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    allProducts = await response.json();

    displayProducts();
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

const createProductCard = (product) => {
  return `
    <div class="products">
      <h3>${product.title}</h3>

      <img src="${product.image}" alt="${product.title}">

      <p>Price: $${product.price}</p>

      <button type="button" data-product-id="${product.id}">
        Add Cart
      </button>

    </div>
  `;
};

const displayProducts = () => {
  const productsContainer = document.querySelector("#products");

  productsContainer.innerHTML = allProducts.map(createProductCard).join("");
};

// ADD PRODUCT TO CART
// This function runs when the user clicks the
// Add Cart button on the product listing.

const addToCart = (productId) => {
  const selectedProduct = allProducts.find(
    (product) => product.id === productId,
  );

  if (!selectedProduct) {
    return;
  }
  // Check whether the product already exists
  const existingProduct = cartItems.find((item) => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cartItems.push({
      ...selectedProduct,
      quantity: 1,
    });
  }

  displayCart();
};

// 6. CREATE CART PRODUCT HTML
const createCartItem = (product) => {
  const subtotal = product.price * product.quantity;

  // toFixed(2) formats a number with exactly 2 decimal places.

  return `
    <div class="cart_product">
      <img src="${product.image}" alt="${product.title}">

      <h3>${product.title}</h3>
      <p>Price: $${product.price.toFixed(2)}</p>

      <div class="quantity">
        <button
          type="button"
          data-action="decrease"
          data-product-id="${product.id}"
        >
          -
        </button>

        <span>${product.quantity}</span>

        <button
          type="button"
          data-action="increase"
          data-product-id="${product.id}"
        >
          +
        </button>
      </div>

      <p>Subtotal: $${subtotal.toFixed(2)}</p>
    </div>
  `;
};

// 7. DISPLAY CART ITEMS
const displayCart = () => {
  const cartContainer = document.querySelector("#cart_container");

  if (cartItems.length === 0) {
    cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
    return;
  }

  cartContainer.innerHTML = `
    <h2>My Cart</h2>

    ${cartItems.map(createCartItem).join("")}

    <h2>Total: $${calculateTotal().toFixed(2)}</h2>
  `;
};

// 8. INCREASE PRODUCT QUANTITY
const increaseQuantity = (productId) => {
  const selectedProduct = cartItems.find((product) => product.id === productId);

  if (!selectedProduct) {
    return;
  }

  selectedProduct.quantity++;

  displayCart();
};

// 9. DECREASE PRODUCT QUANTITY
const decreaseQuantity = (productId) => {
  const selectedProduct = cartItems.find((product) => product.id === productId);

  if (!selectedProduct) {
    return;
  }

  if (selectedProduct.quantity > 1) {
    selectedProduct.quantity--;
  } else {
    // Remove product when quantity reaches zero
    cartItems = cartItems.filter((product) => product.id !== productId);
  }

  displayCart();
};

// 10. CALCULATE TOTAL PRICE
const calculateTotal = () => {
  const calculateProductTotal = (total, product) => {
    return total + product.price * product.quantity;
  };

  return cartItems.reduce(calculateProductTotal, 0);
};

// 11. HANDLE PRODUCT BUTTON CLICKS
const handleProductClick = (event) => {
  // event.target means the element that was clicked.
  // .closest("button") looks for the nearest button element
  // When you click Add Cart, closest("button") finds that button.
  const button = event.target.closest("button");

  if (!button) {
    return;
  }
  // This gives us "1" as a string.
  // Number() converts it into the number 1.
  const productId = Number(button.dataset.productId);

  addToCart(productId);
};

// 12. HANDLE CART BUTTON CLICKS
const handleCartClick = (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.productId);

  const action = button.dataset.action;

  if (action === "increase") {
    increaseQuantity(productId);
  }

  if (action === "decrease") {
    decreaseQuantity(productId);
  }
};

// 13. INITIALIZE APPLICATION
const initializeApp = () => {
  // Listen for product button clicks
  document
    .querySelector("#products")
    .addEventListener("click", handleProductClick);

  // Listen for cart quantity button clicks
  document
    .querySelector("#cart_container")
    .addEventListener("click", handleCartClick);

  // Fetch products when application starts
  getProducts();
};

initializeApp();
