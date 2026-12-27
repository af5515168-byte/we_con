const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const signupForm = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3500);
}

function closeMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

window.addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

if (signupForm && emailInput) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email) {
      showToast("Please enter your email address.");
      emailInput.focus();
      return;
    }
    if (!emailInput.validity.valid) {
      showToast("Please enter a valid email address.");
      emailInput.focus();
      return;
    }
    showToast("Welcome to We Connect! We'll be in touch soon.");
    signupForm.reset();
  });
}

const observedSections = document.querySelectorAll("main section[id]");
const navigationLinks = navLinks ? navLinks.querySelectorAll("a") : [];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

const profileForm = document.getElementById("profileForm");
if (profileForm) {
  const profilePreview = document.getElementById("profilePreview");
  const profileImageInput = document.getElementById("profileImage");
  const profileName = document.getElementById("profileName");
  const profileRole = document.getElementById("profileRole");
  const profileBio = document.getElementById("profileBio");
  const profileLocation = document.getElementById("profileLocation");
  const previewName = document.getElementById("previewName");
  const previewRole = document.getElementById("previewRole");
  const previewBio = document.getElementById("previewBio");
  const previewLocation = document.getElementById("previewLocation");

  let imageData = "";
  try {
    const savedProfile = JSON.parse(localStorage.getItem("weConnectProfile"));
    if (savedProfile) {
      profileName.value = savedProfile.name || "";
      profileRole.value = savedProfile.role || "";
      profileBio.value = savedProfile.bio || "";
      profileLocation.value = savedProfile.location || "";
      imageData = savedProfile.image || "";
      if (imageData) profilePreview.src = imageData;
      updateProfilePreview();
    }
  } catch (error) {
    console.warn("Could not load the saved profile.", error);
  }

  function updateProfilePreview() {
    previewName.textContent = profileName.value.trim() || "Your name";
    previewRole.textContent = profileRole.value.trim() || "Developer";
    previewBio.textContent = profileBio.value.trim() || "Share a short introduction about yourself.";
    previewLocation.textContent = profileLocation.value.trim() || "Location";
  }

  [profileName, profileRole, profileBio, profileLocation].forEach((input) => {
    input.addEventListener("input", updateProfilePreview);
  });

  profileImageInput.addEventListener("change", () => {
    const file = profileImageInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file.");
      profileImageInput.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Please choose an image smaller than 2 MB.");
      profileImageInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      imageData = reader.result;
      profilePreview.src = imageData;
    });
    reader.readAsDataURL(file);
  });

  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const profile = {
      name: profileName.value.trim(),
      role: profileRole.value.trim(),
      bio: profileBio.value.trim(),
      location: profileLocation.value.trim(),
      image: imageData
    };
    if (!profile.name) {
      showToast("Please enter your name.");
      profileName.focus();
      return;
    }
    try {
      localStorage.setItem("weConnectProfile", JSON.stringify(profile));
      showToast("Profile saved successfully.");
    } catch (error) {
      showToast("The profile is too large to save in this browser.");
      console.warn("Could not save the profile.", error);
    }
  });
}
  
