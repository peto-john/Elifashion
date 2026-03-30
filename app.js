const modal = new bootstrap.Modal(document.getElementById('productModal'));

// Número Maximo de productos visibles inicialmente
let visibleProducts = 6;

// Para futuras categorías o filtros
let currentCategory = "all";

/* RENDER PRODUCTOS */
function renderProducts() {
  const grid = document.getElementById('products-grid');

  let filtered = currentCategory === "all"
  ? PRODUCTS
  : PRODUCTS.filter(p => p.category === currentCategory);

  const items = filtered.slice(0, visibleProducts);

  grid.innerHTML = items.map(p => `
    <div class="col-md-4">
      <div class="product-card position-relative" onclick="openModal(${p.id})">

      ${p.offer ? '<span class="offer-badge">OFERTA</span>' : ''}

        <img src="${p.image}" class="product-img" loading="lazy">
        
        <div class="product-info">
          <h5>${p.name}</h5>
          <p>$${p.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  `).join('');

  if (visibleProducts < PRODUCTS.length) {
    grid.innerHTML += `
      <div class="col-12 text-center">
        <button class="btn btn-outline-light" onclick="loadMore()">Ver más</button>
      </div>
    `;
  }
}

/* CARGAR MÁS */
function loadMore() {
  visibleProducts += 6;
  renderProducts();
}

/* MODAL */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);

  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-image').src = p.image;
  document.getElementById('modal-description').textContent = p.description;
  document.getElementById('modal-price').textContent = "$" + p.price.toLocaleString();

  /* COLORES */
  const container = document.getElementById('modal-colors');

  container.innerHTML = p.colors.map((c, index) =>
    `<span class="color-circle ${index === 0 ? 'active' : ''}" 
      style="background:${c}" 
      onclick="changeColor(this)">
    </span>`
  ).join('');

  const message = encodeURIComponent(`Hola, quiero comprar: ${p.name}`);
  document.getElementById('buy-btn').href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  modal.show();
}

/* CAMBIO VISUAL DE COLOR */
function changeColor(el) {
  document.querySelectorAll('.color-circle').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

// Renderizado inicial del slider y productos
function renderSlider() {
  const track = document.getElementById('slider-track');

  // duplicamos para efecto infinito
  const items = [...PROMOS, ...PROMOS,];

  track.innerHTML = items.map(p => `

    ${p.offer ? '<span class="offer-badge" style="font-size: 7px; width: 20%;">OFERTA</span>' : ''}

    <img 
      src="${p.image}" 
      loading="lazy"
      onclick="openModal(${p.id})"
      style="cursor:pointer"
      
    >
  `).join('');
}

renderSlider();

renderProducts();


// Filtro de categorías (ejemplo para futuras implementaciones)
function filterCategory(category, e) { // <-- Recibe el evento 'e'
  currentCategory = category;
  visibleProducts = 6;

  // Quitar la clase active de todos los botones
  document.querySelectorAll('#category-filters .btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Usar e.currentTarget para asegurar que el botón sea el que se activa
  if (e) {
    e.currentTarget.classList.add('active');
  }

  renderProducts();
}
