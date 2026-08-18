const galleryItems = [
  {
    id: "img1",
    src: "./assets/img1.jpg",
    title: "Smart City",
    theme: "Digital",
    span: "span-6-2",
    desc: "Smart cities use digital technologies, sensors, and connected systems to improve urban living. These technologies help manage traffic, energy consumption, waste collection, and public services more efficiently. By combining innovation with infrastructure, smart cities can reduce environmental impact while improving the quality of life for residents. They represent a major step toward sustainable urban development."
  },
  {
    id: "img2",
    src: "./assets/img2.jpg",
    title: "High-Speed Rail",
    theme: "Mobility",
    span: "span-3-1",
    desc: "High-speed rail networks provide fast, reliable, and efficient transportation between cities and regions. They reduce travel times and improve connectivity for both people and businesses. Investing in modern transportation infrastructure supports economic growth, creates employment opportunities, and encourages sustainable mobility by reducing dependence on road transport."
  },
  {
    id: "img3",
    src: "./assets/img3.jpg",
    title: "Solar Farm",
    theme: "Energy",
    span: "span-3-1",
    desc: "Solar farms convert sunlight into clean electricity, providing a sustainable source of energy for homes, industries, and communities. They help reduce greenhouse gas emissions and reliance on fossil fuels. As technology advances, solar power is becoming more affordable and accessible, supporting the transition to greener and more resilient energy systems."
  },
  {
    id: "img4",
    src: "./assets/img4.jpg",
    title: "Wind Turbines",
    theme: "Energy",
    span: "span-3-1",
    desc: "Wind turbines generate renewable electricity by harnessing the natural power of the wind. They provide a clean alternative to conventional energy production methods. Large-scale wind projects contribute to sustainable industrial development while helping countries meet their environmental and energy goals."
  },
  {
    id: "img5",
    src: "./assets/img5.jpg",
    title: "Industrial Robotics",
    theme: "Industry",
    span: "span-3-1",
    desc: "Robotic systems are transforming manufacturing by increasing precision, efficiency, and productivity. They assist with repetitive and complex tasks in modern factories. Industrial automation encourages innovation and helps industries remain competitive while maintaining high standards of quality and safety."
  },
  {
    id: "img6",
    src: "./assets/img6.jpg",
    title: "Fiber Optic Networks",
    theme: "Digital",
    span: "span-6-2",
    desc: "Fiber optic networks enable the rapid transmission of information across vast distances. They form the foundation of modern communication systems and internet services. Reliable digital connectivity supports education, healthcare, business growth, and access to information, making it a critical component of modern infrastructure."
  },
  {
    id: "img7",
    src: "./assets/img7.jpg",
    title: "Modern Bridge",
    theme: "Mobility",
    span: "span-3-1",
    desc: "Modern bridges play an important role in connecting communities and supporting transportation networks. They facilitate trade, mobility, and economic development. Strong and resilient infrastructure ensures long-term reliability and helps societies adapt to future challenges, including population growth and climate change."
  },
  {
    id: "img8",
    src: "./assets/img8.jpg",
    title: "Data Center",
    theme: "Digital",
    span: "span-3-1",
    desc: "Data centers store and process the vast amounts of information used by businesses, governments, and online services every day. They are essential to the operation of the digital economy. As demand for technology continues to grow, efficient and sustainable data centers are becoming increasingly important to support innovation and connectivity."
  },
  {
    id: "img9",
    src: "./assets/img9.jpg",
    title: "Electric Vehicles",
    theme: "Mobility",
    span: "span-6-1",
    desc: "Electric vehicles provide a cleaner alternative to traditional transportation by reducing emissions and improving energy efficiency. They play a significant role in creating sustainable transportation systems. The continued development of electric vehicle technology encourages innovation and supports global efforts to reduce environmental impact."
  }
];

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lbImg");
const lightboxTitle = document.getElementById("lbTitle");
const lightboxDesc = document.getElementById("lbDesc");
const lightboxTheme = document.getElementById("lbTheme");

let activeFilter = "All";
let lightboxIndex = 0;

function getVisibleItems() {
  if (activeFilter === "All") return galleryItems;
  return galleryItems.filter((item) => item.theme === activeFilter);
}

function renderGallery() {
  if (!grid) return;

  const visibleItems = getVisibleItems();
  grid.innerHTML = visibleItems
    .map(
      (item) => `
        <button class="tile ${item.span}" data-id="${item.id}">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
          <div class="tile-overlay">
            <div>
              <span class="tile-theme">${item.theme}</span>
              <p class="tile-title">${item.title}</p>
            </div>
            <span class="tile-cta">View →</span>
          </div>
        </button>
      `
    )
    .join("");

  grid.querySelectorAll(".tile").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button.dataset.id));
  });
}

function openLightbox(id) {
  const visibleItems = getVisibleItems();
  lightboxIndex = visibleItems.findIndex((item) => item.id === id);

  if (lightboxIndex < 0) return;
  updateLightbox(visibleItems[lightboxIndex]);

  if (lightbox) {
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
}

function closeLightbox() {
  if (lightbox) {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
}

function updateLightbox(item) {
  if (!item || !lightboxImage || !lightboxTitle || !lightboxDesc || !lightboxTheme) return;

  lightboxImage.src = item.src;
  lightboxImage.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
  lightboxTheme.textContent = item.theme;
}

function moveLightbox(step) {
  const visibleItems = getVisibleItems();
  if (!visibleItems.length) return;

  lightboxIndex = (lightboxIndex + step + visibleItems.length) % visibleItems.length;
  updateLightbox(visibleItems[lightboxIndex]);
}

if (filters) {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;

    activeFilter = button.dataset.filter;
    filters.querySelectorAll(".filter").forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderGallery();
  });
}

const closeButton = document.getElementById("lbClose");
const closeXButton = document.getElementById("lbX");
const prevButton = document.getElementById("lbPrev");
const nextButton = document.getElementById("lbNext");

if (closeButton) closeButton.addEventListener("click", closeLightbox);
if (closeXButton) closeXButton.addEventListener("click", closeLightbox);
if (prevButton) prevButton.addEventListener("click", () => moveLightbox(-1));
if (nextButton) nextButton.addEventListener("click", () => moveLightbox(1));

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (!lightbox || lightbox.hidden) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

renderGallery();
