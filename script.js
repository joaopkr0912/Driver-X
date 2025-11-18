console.log("Site Web Shoes iniciado");

// ===== Troca de Abas =====
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // remove classe ativa
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    // adiciona na aba clicada
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ===== Pesquisa no Catálogo =====
const searchInput = document.querySelector(".search-box input");
const catalogItems = document.querySelectorAll(".catalog-item");

searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.toLowerCase();
  catalogItems.forEach(item => {
    const text = item.innerText.toLowerCase();
    item.style.display = text.includes(filter) ? "block" : "none";
  });
});