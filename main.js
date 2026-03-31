const listWrapper = document.getElementById("list"); // Matches <ul id="list">
const searchInput = document.getElementById("search");
const form = document.getElementById("form");
const sortSelect = document.getElementById("select");

// Use the variable name from your pokemons.js (assuming it's named 'pokemons')
const data = typeof pokemons !== 'undefined' ? pokemons : []; 

function renderData(items) {
  listWrapper.innerHTML = "";

  items.slice(0, 50).forEach(item => {
    const li = document.createElement("li");
    
    // Using your existing Tailwind classes
    li.className = "w-[300px] bg-gray-800 text-white rounded-2xl p-4 flex flex-col items-center gap-3 transition-all duration-500 hover:cursor-pointer shadow-lg hover:shadow-2xl hover:scale-105";
    
    li.innerHTML = `
      <h2 class="text-xl font-bold text-center">${item.name || item.title}</h2>
      <img src="${item.img || item.image}" class="rounded-xl shadow-md w-full h-[200px] object-contain" alt="${item.name}">
      <p class="text-gray-400">${item.type || item.genres}</p>
      <p class="text-yellow-400 font-bold">${item.weight || item.year || ''}</p>
    `;
    
    listWrapper.appendChild(li);
  });
}

// Initial Render
renderData(data);

// Search & Sort Handler
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const searchValue = searchInput.value.toLowerCase().trim();
  const sortValue = sortSelect.value;

  // 1. Filter
  let filtered = data.filter(item => {
    const searchTarget = `${item.name} ${item.type} ${item.title}`.toLowerCase();
    return searchTarget.includes(searchValue);
  });

  // 2. Sort
  filtered.sort((a, b) => {
    const nameA = (a.name || a.title).toLowerCase();
    const nameB = (b.name || b.title).toLowerCase();

    if (sortValue === "a-z") {
      return nameA.localeCompare(nameB);
    } else {
      return nameB.localeCompare(nameA);
    }
  });

  // 3. Render Results
  if (filtered.length === 0) {
    listWrapper.innerHTML = `<p class="text-white text-center w-full">No results found...</p>`;
  } else {
    renderData(filtered);
  }
});