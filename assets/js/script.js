'use strict';

/* ========== ELEMENT TOGGLE FUNCTION ========== */
const elementToggleFunc = function (elem) {
  if (elem) elem.classList.toggle("active");
};

/* ========== SIDEBAR TOGGLE ========== */
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}

/* ========== TESTIMONIAL MODAL ========== */
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {
  elementToggleFunc(modalContainer);
  elementToggleFunc(overlay);
};

testimonialsItem.forEach(item => {
  item.addEventListener("click", function () {
    if (!modalImg || !modalTitle || !modalText) return;

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);

/* ========== CUSTOM SELECT + FILTER ========== */
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

const filterFunc = function (selectedValue) {
  filterItems.forEach(item => {
    if (selectedValue === "all" || selectedValue === item.dataset.category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

selectItems.forEach(item => {
  item.addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
});

let lastClickedBtn = filterBtn[0];
filterBtn.forEach(btn => {
  btn.addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

/* ========== CONTACT FORM VALIDATION ========== */
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

formInputs.forEach(input => {
  input.addEventListener("input", function () {
    if (form && form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
});

/* ========== PAGE NAVIGATION ========== */
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(navLink => {
  navLink.addEventListener("click", function () {
    const targetPage = this.innerHTML.toLowerCase();

    pages.forEach((page, index) => {
      if (targetPage === page.dataset.page) {
        page.classList.add("active");
        navigationLinks[index].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        page.classList.remove("active");
        navigationLinks[index].classList.remove("active");
      }
    });
  });
});
 /* ========== CERTIFICATES MODAL ========== */
const certItems = document.querySelectorAll("[data-certificates-item]");
const certModal = document.querySelector("[data-certificates-modal]");
const certOverlay = document.querySelector("[data-certificates-overlay]");
const certCloseBtn = document.querySelector("[data-certificates-close]");
const certPreviewImg = document.querySelector("[data-certificates-preview]");
const certPreviewTitle = document.querySelector("[data-certificates-preview-title]");
const certPreviewText = document.querySelector("[data-certificates-preview-text]");

const toggleCertModal = () => {
  certModal.classList.toggle("active");
  certOverlay.classList.toggle("active");
};

certItems.forEach(item => {
  item.addEventListener("click", function (e) {
    e.preventDefault(); // link click prevent
    const img = this.querySelector("[data-certificates-img]");
    const title = this.querySelector("[data-certificates-title]");
    const text = this.querySelector("[data-certificates-text]");

    if (img) {
      certPreviewImg.src = img.src;
      certPreviewImg.alt = img.alt;
    }
    if (title) certPreviewTitle.innerHTML = title.innerHTML;
    if (text) certPreviewText.innerHTML = text.innerHTML;

    toggleCertModal();
  });
});

if (certCloseBtn) certCloseBtn.addEventListener("click", toggleCertModal);
if (certOverlay) certOverlay.addEventListener("click", toggleCertModal);
