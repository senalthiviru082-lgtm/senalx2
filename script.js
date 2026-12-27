// FreeZone catalogue: edit these lists to add more games and apps.
// Use official publisher pages for downloads. Some titles may be paid.
const games = [
  {name:"Minecraft",category:"Sandbox",image:"https://minecraft.fr/wp-content/uploads/2024/11/cerisier-auroras-shaders-minecraft-1200x675.jpg",description:"Build, explore and survive in your own blocky world.",platform:"PC • Console • Mobile",url:"https://www.minecraft.net/"},
  {name:"SuperTuxKart",category:"Racing",icon:"🏎️",description:"A fun, free and open-source kart racing game.",platform:"Windows • Linux • macOS",url:"https://supertuxkart.net/"},
  {name:"0 A.D.",category:"Strategy",icon:"🏛️",description:"A free historical real-time strategy game.",platform:"Windows • Linux • macOS",url:"https://play0ad.com/"},
  {name:"The Battle for Wesnoth",category:"Strategy",icon:"⚔️",description:"A turn-based fantasy strategy game with campaigns.",platform:"Windows • Linux • macOS",url:"https://www.wesnoth.org/"},
  {name:"OpenTTD",category:"Adventure",icon:"🚂",description:"Build and manage your own transport company.",platform:"Windows • Linux • macOS",url:"https://www.openttd.org/"}
];
const apps = [
  {name:"Blender",category:"Creative",icon:"🎨",description:"Free and open-source 3D creation software.",platform:"Windows • Linux • macOS",url:"https://www.blender.org/download/"},
  {name:"GIMP",category:"Creative",icon:"🖌️",description:"Free image editing and graphic design software.",platform:"Windows • Linux • macOS",url:"https://www.gimp.org/downloads/"},
  {name:"VLC Media Player",category:"Media",icon:"🎬",description:"Free media player for many audio and video formats.",platform:"Windows • Linux • macOS",url:"https://www.videolan.org/vlc/"},
  {name:"Audacity",category:"Media",icon:"🎙️",description:"Free audio recording and editing software.",platform:"Windows • Linux • macOS",url:"https://www.audacityteam.org/download/"},
  {name:"Firefox",category:"Browser",icon:"🦊",description:"A free, open-source web browser.",platform:"Windows • Linux • macOS",url:"https://www.mozilla.org/firefox/new/"},
  {name:"7-Zip",category:"Utility",icon:"📦",description:"Free file archiver and compression utility.",platform:"Windows",url:"https://www.7-zip.org/"}
];

function createCard(item) {
  const card = document.createElement("article");
  card.className = "download-card";
  const imageArea = document.createElement("div");
  imageArea.className = "card-image";
  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name + " game screenshot";
    img.loading = "lazy";
    img.onerror = () => { imageArea.innerHTML = '<span class="card-icon">🎮</span>'; };
    imageArea.appendChild(img);
  } else {
    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.textContent = item.icon || "⭐";
    imageArea.appendChild(icon);
  }
  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = item.category.toUpperCase();
  imageArea.appendChild(category);

  const info = document.createElement("div");
  info.className = "card-info";
  const titleRow = document.createElement("div");
  titleRow.className = "card-title-row";
  const title = document.createElement("h3");
  title.textContent = item.name;
  const free = document.createElement("span");
  free.className = "free-label";
  free.textContent = item.name === "Minecraft" ? "OFFICIAL SITE" : "FREE";
  titleRow.append(title, free);

  const description = document.createElement("p");
  description.textContent = item.description;
  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const platform = document.createElement("span");
  platform.className = "platform";
  platform.textContent = item.platform;
  const link = document.createElement("a");
  link.className = "download-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "VIEW DOWNLOAD ↗";
  bottom.append(platform, link);
  info.append(titleRow, description, bottom);
  card.append(imageArea, info);
  return card;
}

function renderList(items, gridId, countId, searchId, categoryId) {
  const term = document.getElementById(searchId).value.trim().toLowerCase();
  const category = document.getElementById(categoryId).value;
  const filtered = items.filter(item =>
    (item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term)) &&
    (category === "all" || item.category === category)
  );
  const grid = document.getElementById(gridId);
  document.getElementById(countId).textContent = `${filtered.length} ITEMS`;
  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No results found. Try another search.";
    grid.appendChild(empty);
    return;
  }
  filtered.forEach(item => grid.appendChild(createCard(item)));
}
function updateGames() { renderList(games,"gameGrid","gameCount","gameSearch","gameCategory"); }
function updateApps() { renderList(apps,"appGrid","appCount","appSearch","appCategory"); }
["gameSearch","gameCategory"].forEach(id => document.getElementById(id).addEventListener("input", updateGames));
["appSearch","appCategory"].forEach(id => document.getElementById(id).addEventListener("input", updateApps));
updateGames(); updateApps();
document.getElementById("year").textContent = new Date().getFullYear();

// Front-end demo only. Connect a secure backend for real accounts.
const dialog = document.getElementById("authDialog");
const form = document.getElementById("authForm");
const message = document.getElementById("authMessage");
let registerMode = false;
document.getElementById("openAuth").addEventListener("click", () => { message.textContent = ""; dialog.showModal(); });
document.getElementById("closeAuth").addEventListener("click", () => dialog.close());
document.getElementById("switchMode").addEventListener("click", () => {
  registerMode = !registerMode;
  document.getElementById("authHeading").textContent = registerMode ? "CREATE ACCOUNT" : "LOGIN";
  document.getElementById("authSubmit").textContent = registerMode ? "CREATE ACCOUNT" : "LOGIN";
  document.getElementById("switchPrompt").textContent = registerMode ? "Already have an account?" : "New to FreeZone?";
  document.getElementById("switchMode").textContent = registerMode ? "Login" : "Create account";
  message.textContent = "";
});
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  message.textContent = registerMode
    ? "Demo only: connect a secure backend to create your account."
    : "Demo only: connect a secure backend to log in.";
});
