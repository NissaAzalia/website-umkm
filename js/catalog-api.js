const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

console.log(catalogStatus, produkGrid, produkRingkasan, produkUnggulan, tombolFilter);

let products = [];
let activeCategory = "Semua";

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

// function formatRupiah(nilai) {
//     return new Intl.NumberFormat("id-ID", {
//         style: "currency",
//         currency: "IDR",
//         maximumFractionDigits: 0,
//     }).format(nilai);
// }

function getStockStatus(stock) {
  if (stock === 0) {
    return {
      label: "Habis",
      className: "empty"
    };
  }

  if (stock <= 5) {
    return {
      label: "Stok terbatas",
      className: "warning"
    };
  }

  return {
    label: "Tersedia",
    className: ""
  };
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("js-product-card");

  const title = document.createElement("h3");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.price);

  const stock = document.createElement("span");
  const status = getStockStatus(product.stock);

  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;

  // Tombol sembunyikan
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");

  removeButton.addEventListener("click", () => {
    hiddenProducts.push(product.id);

    card.remove();

    produkStatus.textContent =
      "Satu kartu disembunyikan dari tampilan sementara.";

    updateSummary();
  });

  card.append(title, category, description, price,stock,removeButton);
  return card;
}

function createEmptyState() {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = "Belum ada produk yang tersedia.";
  return empty;
}


async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();
    renderProducts(products);
    if (products.length > 0) {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}


function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {

    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    event.currentTarget.classList.add("is-active");

    activeCategory = event.currentTarget.dataset.filter;

    const filtered = activeCategory === "Semua"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

    renderProducts(filtered);

    if (filtered.length > 0) {
      setStatus("success", `${filtered.length} produk berhasil dimuat.`);
    }
  });
});

loadProducts();