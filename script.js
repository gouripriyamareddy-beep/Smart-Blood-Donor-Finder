const STORAGE_KEY = "bloodlink_demo_donors_v1";

const sampleDonors = [
  {id:"sample-1",name:"Ananya Reddy",blood:"O+",city:"Kurnool",phone:"",available:true,sample:true},
  {id:"sample-2",name:"Rahul Kumar",blood:"B+",city:"Nandyal",phone:"",available:true,sample:true},
  {id:"sample-3",name:"Priya Sharma",blood:"A+",city:"Kurnool",phone:"",available:false,sample:true},
  {id:"sample-4",name:"Sandeep Rao",blood:"AB+",city:"Anantapur",phone:"",available:true,sample:true},
  {id:"sample-5",name:"Meena Devi",blood:"O-",city:"Kadapa",phone:"",available:true,sample:true},
  {id:"sample-6",name:"Arjun Naidu",blood:"B-",city:"Kurnool",phone:"",available:true,sample:true}
];

const $ = (id) => document.getElementById(id);
let toastTimer;

function getDonors() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return [...saved, ...sampleDonors];
  } catch (error) {
    console.warn("Could not read saved demo profiles.", error);
    return sampleDonors;
  }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}

function renderDonors(list = getDonors()) {
  const grid = $("donorResults");
  grid.innerHTML = "";
  $("donorCount").textContent = getDonors().length;
  $("resultSummary").textContent = `Showing ${list.length} ${list.length === 1 ? "profile" : "profiles"}`;
  $("emptyState").classList.toggle("hidden", list.length !== 0);

  list.forEach(donor => {
    const card = document.createElement("article");
    card.className = "donor-card";
    const status = donor.available
      ? '<span class="availability">● Available</span>'
      : '<span class="availability off">● Not available now</span>';
    const contact = donor.phone
      ? `<a class="contact-link" href="tel:${escapeHTML(donor.phone)}">Contact ↗</a>`
      : '<span class="contact-link" title="Sample profile has no contact number">Contact details unavailable</span>';
    card.innerHTML = `
      <div class="donor-card-top"><span class="blood-badge">${escapeHTML(donor.blood)}</span>${status}</div>
      <h4>${escapeHTML(donor.name)}</h4>
      <p class="donor-location">⌖ ${escapeHTML(donor.city)}</p>
      <div class="donor-card-bottom"><small>${donor.sample ? "Sample profile" : "Community profile"}</small>${contact}</div>`;
    grid.appendChild(card);
  });
}

function applySearch(event) {
  if (event) event.preventDefault();
  const blood = $("searchBlood").value;
  const city = $("searchCity").value.trim().toLowerCase();
  const availability = $("searchAvailability").value;
  const filtered = getDonors().filter(donor => {
    const matchesBlood = !blood || donor.blood === blood;
    const matchesCity = !city || donor.city.toLowerCase().includes(city);
    const matchesAvailability = !availability ||
      (availability === "yes" ? donor.available : !donor.available);
    return matchesBlood && matchesCity && matchesAvailability;
  });
  renderDonors(filtered);
}

function openModal(id) {
  $(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
  const firstInput = $(id).querySelector("input");
  if (firstInput) setTimeout(() => firstInput.focus(), 50);
}

function closeModal() {
  $("registerModal").classList.add("hidden");
  document.body.style.overflow = "";
}

$("searchForm").addEventListener("submit", applySearch);
$("clearFilters").addEventListener("click", () => {
  $("searchForm").reset();
  renderDonors();
});
$("resetSearch").addEventListener("click", () => {
  $("searchForm").reset();
  renderDonors();
});
document.querySelectorAll("[data-open-modal]").forEach(button => {
  button.addEventListener("click", () => openModal(button.dataset.openModal));
});
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeModal));
$("registerModal").addEventListener("click", event => {
  if (event.target === $("registerModal")) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

$("registerForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("donorName").value.trim();
  const blood = $("donorBlood").value;
  const city = $("donorCity").value.trim();
  const phone = $("donorPhone").value.trim();
  const available = $("donorAvailable").checked;

  if (!name || !blood || !city || !$("consent").checked) {
    $("formMessage").textContent = "Please complete the required fields and consent.";
    return;
  }
  if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
    $("formMessage").textContent = "Please enter a valid phone number or leave it blank.";
    return;
  }

  const donor = {id:`user-${Date.now()}`, name, blood, city, phone, available, sample:false};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.unshift(donor);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch (error) {
    $("formMessage").textContent = "Your browser could not save this profile. Check storage settings.";
    return;
  }

  $("registerForm").reset();
  $("formMessage").textContent = "Your demo profile was added successfully!";
  renderDonors();
  showToast("Donor profile added to this browser.");
  setTimeout(closeModal, 900);
});

$("menuToggle").addEventListener("click", () => {
  const links = $("navLinks");
  const open = links.classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => {
  $("navLinks").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded", "false");
}));

$("year").textContent = new Date().getFullYear();
renderDonors();
