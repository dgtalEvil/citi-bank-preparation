const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const results = document.getElementById("results");
let products = [];

async function fetchProducts(query = "") {
  const url = `https://dummyjson.com/products/search?limit=125&q=${query}`;
  const res = await fetch(url);
  const data = await res.json();
  products = data.products;
  applyFilter();
}

function applyFilter() {
  const selectedCategory = categoryFilter.value;
  let filtered = products;
  if (selectedCategory) {
    filtered = products.filter(
      (product) => product.category === selectedCategory
    );
  }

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
    <p>Price:$${product.price}</p>
    <p>Category:${product.category}</p>
    `;
    results.appendChild(div);
  });
}

searchInput.addEventListener("input", () => {
  fetchProducts(searchInput.value);
});

categoryFilter.addEventListener("change", applyFilter);

fetchProducts();
