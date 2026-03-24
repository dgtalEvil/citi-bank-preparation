// The requirements for this feature are:
// - Implement a search bar that enables users to type a query to search for products.
// - Display the search results in a list, showing the product title, price, and category.
// - Implement a filter to further limit the products only from one of two specific categories (smartphones, mobile-accessories).
// - Allow users to search products in both categories (with no filter selected) or with the search and filter queries (e.g., search for "iPhone" within the "smartphones" category or without any category selected).
// - Show a message if no products match the search and filter criteria.

// This endpoint can be used to fetch a list of products: https://dummyjson.com/products/search?limit=125&q={query}. Each product has the following structure:
// {
//   "products": [
//     {
//       "id": 1,
//       "title": "iPhone X",
//       "price": 19.99,
//       "category": "smartphones"
//     }
//   ]
// }

// Note: Keep the limit parameter equal to 125.

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const results = document.getElementById("results");
let products = [];
let lastQuery = "";

async function fetchProducts(query = "") {
  if (query === lastQuery) return;
  lastQuery = query;

  try {
    results.innerHTML = "Loading...";
    const res = await fetch(
      `https://dummyjson.com/products/search?limit=125&q=${query}`,
    );
    const data = await res.json();
    products = data.products;
    applyFilter();
  } catch (err) {
    results.innerHTML = "Something went wrong";
  }
}

function applyFilter() {
  const selectedCategory = categoryFilter.value;
  const filtered = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  renderProducts(filtered);
}

function renderProducts(list) {
  results.innerHTML = "";
  if (list.length === 0) {
    results.innerHTML = "<p>No products found</p>";
    return;
  }
  list.forEach((product) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h4>${product.title}</h4>
         <p>Price: ${product.price}</p>
         <p>Category: ${product.category}</p>`;
    results.appendChild(div);
  });
}

let debounceTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    fetchProducts(searchInput.value);
  }, 400);
});
categoryFilter.addEventListener("change", applyFilter);

fetchProducts();
