const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const produkStatus = document.querySelector("#produk-status");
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
  card.classList.add("product-card", "js-product-card");

  // Gambar produk
  if (product.image) {
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.classList.add("product-image");
    card.append(image);
  }

  // Keterangan kategori
  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  // Badge unggulan
  if (product.featured) {
    const badge = document.createElement("span");
    badge.classList.add("product-badge");
    badge.textContent = "Unggulan";
    card.append(category, badge);
  } else {
    card.append(category);
  }

  // Nama produk
  const title = document.createElement("h3");
  title.textContent = product.name;

  // Deskripsi
  const description = document.createElement("p");
  description.classList.add("product-description");
  description.textContent = product.description;

  // Harga
  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.price);

  // Status stok
  const status = getStockStatus(product.stock);
  const stock = document.createElement("span");
  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;

  // Bagian harga dan stok
  const productInfo = document.createElement("div");
  productInfo.classList.add("product-info");
  productInfo.append(price, stock);

  // Tombol kontak
  const contactLink = document.createElement("a");
  contactLink.href = "kontak.html";
  contactLink.textContent = "Tanya Produk";
  contactLink.classList.add("button");

  // Tombol sembunyikan
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");

  removeButton.addEventListener("click", () => {
    card.remove();

    const remaining =
      produkGrid.querySelectorAll(".js-product-card").length;

    produkRingkasan.textContent =
      `${remaining} produk ditampilkan.`;

    produkStatus.textContent =
      "Satu kartu disembunyikan dari tampilan sementara.";
  });

  card.append(title, description, productInfo, contactLink, removeButton);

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
    const column = document.createElement("div");
    column.classList.add("col-12", "col-md-4");

    column.append(createProductCard(product));
    produkGrid.append(column);
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
  produkStatus.textContent = "Semua produk berhasil ditampilkan.";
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