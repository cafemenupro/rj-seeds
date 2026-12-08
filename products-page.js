const grid = document.getElementById("catalog-grid");
const search = document.getElementById("catalog-search");
const filter = document.getElementById("catalog-filter");
const count = document.getElementById("catalog-count");
const empty = document.getElementById("catalog-empty");
const error = document.getElementById("catalog-error");
let products = [];

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "catalog-card";

  const imageLink = document.createElement("a");
  imageLink.className = "catalog-card-image";
  imageLink.href = product.image;
  imageLink.target = "_blank";
  imageLink.rel = "noopener noreferrer";
  imageLink.setAttribute("aria-label", `View ${product.name} package preview`);

  const image = document.createElement("img");
  image.src = product.thumbnail;
  image.alt = `${product.name} seed package preview`;
  image.width = 480;
  image.height = 680;
  image.loading = index < 2 ? "eager" : "lazy";
  image.decoding = "async";
  if (index < 2) image.fetchPriority = "high";
  imageLink.append(image);

  const details = document.createElement("div");
  details.className = "catalog-card-details";
  const collection = document.createElement("span");
  collection.className = "catalog-card-label";
  collection.textContent = product.collectionLabel;
  const title = document.createElement("h3");
  title.textContent = product.name;
  const enquiry = document.createElement("a");
  enquiry.className = "catalog-enquiry";
  enquiry.href = `https://wa.me/917030898000?text=${encodeURIComponent(
    `Hello RJ BIO SEEDS, I would like information about ${product.name}.`,
  )}`;
  enquiry.target = "_blank";
  enquiry.rel = "noopener noreferrer";
  enquiry.textContent = "Ask our team ↗";

  details.append(collection, title, enquiry);
  card.append(imageLink, details);
  return card;
}

function renderProducts() {
  const query = search.value.trim().toLocaleLowerCase();
  const selectedCollection = filter.value;
  const visibleProducts = products.filter((product) => {
    const matchesText = `${product.name} ${product.category}`
      .toLocaleLowerCase()
      .includes(query);
    const matchesCollection =
      !selectedCollection || product.collection === selectedCollection;
    return matchesText && matchesCollection;
  });

  grid.replaceChildren(
    ...visibleProducts.map((product, index) =>
      createProductCard(product, index),
    ),
  );
  count.textContent = `${visibleProducts.length} product ${
    visibleProducts.length === 1 ? "preview" : "previews"
  }`;
  empty.hidden = visibleProducts.length > 0;
}

search.addEventListener("input", renderProducts);
filter.addEventListener("change", renderProducts);

fetch("old-products.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Product list returned ${response.status}`);
    return response.json();
  })
  .then((items) => {
    if (!Array.isArray(items)) throw new Error("Product list has an invalid format");
    products = items;
    renderProducts();
  })
  .catch((loadError) => {
    console.error("Could not load seed product previews.", loadError);
    count.textContent = "Products unavailable";
    error.hidden = false;
  });
