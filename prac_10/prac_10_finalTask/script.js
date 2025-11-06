// script.js
// loads products.json via both fetch and $.getJSON, renders two tables, supports filtering, search, add temporary product
// Ensure you run this folder via a local server (e.g. python -m http.server)

let productsFetch = []; // data loaded with fetch()
let productsJQ = [];    // data loaded with $.getJSON()

const fetchTableBody = document.querySelector('#fetchTable tbody');
const jqTableBody = document.querySelector('#jqTable tbody');
const categorySelect = document.getElementById('categorySelect');
const searchInput = document.getElementById('searchInput');
const fetchCountP = document.getElementById('fetchCount');
const jqCountP = document.getElementById('jqCount');

function renderTable(rows, tbodyElement, countElement) {
  tbodyElement.innerHTML = '';
  rows.forEach(p => {
    const tr = document.createElement('tr');
    if (p.stock < 5) tr.classList.add('low-stock'); // highlight low-stock
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
    `;
    tbodyElement.appendChild(tr);
  });
  countElement.textContent = `Displayed items: ${rows.length}`;
}

// Helper: get unique categories from an array
function uniqueCategories(arr) {
  const s = new Set();
  arr.forEach(p => s.add(p.category));
  return Array.from(s).sort();
}

// Apply filters (category & search) on an array and return new filtered array
function applyFilters(arr) {
  const cat = categorySelect.value;
  const q = searchInput.value.trim().toLowerCase();

  return arr.filter(p => {
    const matchCat = (cat === 'all' || p.category === cat);
    const matchSearch = p.name.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

// Update both displays based on current filters
function updateDisplays() {
  const filteredFetch = applyFilters(productsFetch);
  const filteredJQ = applyFilters(productsJQ);

  renderTable(filteredFetch, fetchTableBody, fetchCountP);
  renderTable(filteredJQ, jqTableBody, jqCountP);

  console.log(`fetch() table displayed items: ${filteredFetch.length}`);
  console.log(`$.getJSON() table displayed items: ${filteredJQ.length}`);
}

// Initialize fetch() table
function initFetch() {
  fetch('products.json')
    .then(resp => {
      if (!resp.ok) throw new Error('Network response was not ok');
      return resp.json();
    })
    .then(data => {
      productsFetch = data.map(p => Object.assign({}, p)); // copy
      // populate category dropdown (combine categories from both sources later)
      const cats = uniqueCategories(productsFetch);
      addCategoriesToSelect(cats);
      updateDisplays();
    })
    .catch(err => console.error('Fetch error:', err));
}

// Initialize jQuery table using $.getJSON
function initJQ() {
  $.getJSON('products.json')
    .done(data => {
      productsJQ = data.map(p => Object.assign({}, p));
      // ensure categories include these too
      const cats = uniqueCategories(productsJQ);
      addCategoriesToSelect(cats);
      updateDisplays();
    })
    .fail((jqxhr, textStatus, error) => {
      console.error('getJSON error:', textStatus, error);
    });
}

// Add categories to the <select> only if not already present
function addCategoriesToSelect(newCats) {
  newCats.forEach(c => {
    if (![...categorySelect.options].some(opt => opt.value === c)) {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      categorySelect.appendChild(opt);
    }
  });
}

// Add product (temporary client-side) — pushes to both arrays with new ID
function addProductTemporary() {
  const name = document.getElementById('addName').value.trim();
  const category = document.getElementById('addCategory').value.trim();
  const price = Number(document.getElementById('addPrice').value);
  const stock = Number(document.getElementById('addStock').value);

  if (!name || !category || isNaN(price) || isNaN(stock)) {
    alert('Please fill all add form fields correctly.');
    return;
  }

  // compute next id = max existing id + 1 across both arrays
  const allIds = [...productsFetch, ...productsJQ].map(p => p.id || 0);
  const nextId = allIds.length ? Math.max(...allIds) + 1 : 1;

  const newProduct = { id: nextId, name, category, price, stock };

  // push to local arrays (client-side only)
  productsFetch.push(Object.assign({}, newProduct));
  productsJQ.push(Object.assign({}, newProduct));

  // Add category to dropdown if new
  addCategoriesToSelect([category]);

  // clear inputs
  document.getElementById('addName').value = '';
  document.getElementById('addCategory').value = '';
  document.getElementById('addPrice').value = '';
  document.getElementById('addStock').value = '';

  // re-render with current filters applied
  updateDisplays();
}

// events
categorySelect.addEventListener('change', updateDisplays);
searchInput.addEventListener('input', updateDisplays);
document.getElementById('addBtn').addEventListener('click', addProductTemporary);

// init both loaders
initFetch();
initJQ();
