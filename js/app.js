console.log("script loaded");
const dashboard = document.getElementById("dashboard");
const Customer = document.getElementById("Customer");
const active = ["font-extrabold", "text-blue-600"];
async function loadPage(page) {
  console.log("loadPage:", page);

  try {
    content.classList.remove("opacity-100", "translate-y-0");
    content.classList.add("opacity-0", "translate-y-4");
    await new Promise((resolve) => setTimeout(resolve, 300));

    const response = await fetch(`/doshboard/${page}.html`);
    if (!response.ok) {
      throw new Error(`Page not found: ${response.status}`);
    }

    console.log("status:", response.status);
    const html = await response.text();
    content.innerHTML = html;

    content.classList.remove("opacity-0", "translate-y-4");
    content.classList.add("opacity-100", "translate-y-0");
  } catch (err) {
    console.error(err);
  }
}
Customer.addEventListener("click", function () {
  dashboard.classList.remove(...active);
  Customer.classList.add(...active);
});
dashboard.addEventListener("click", function () {
  Customer.classList.remove(...active);
  dashboard.classList.add(...active);
});

loadPage("dashboard");

//  scrool animation

const elements = document.querySelectorAll(".scroll-animation");

const view = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
elements.forEach((element) => {
  view.observe(element);
});

// open and close sidebar

const openSideber = document.getElementById("open-sidebar");
const closeSideber = document.getElementById("close-sidebar");
const mobileNaveBar = document.getElementById("mobile__links");

if (openSideber && closeSideber && mobileNaveBar) {
  const openMenue = () => {
    mobileNaveBar.classList.remove("translate-x-full");
    closeSideber.classList.remove("hidden");
    // mobileNaveBar.classList.add("right-0");
  };
  const closeMenue = () => {
    mobileNaveBar.classList.add("translate-x-full");
    closeSideber.classList.add("hidden");

    // mobileNaveBar.classList.remove("right-0");
  };
  openSideber.addEventListener("click", openMenue);
  closeSideber.addEventListener("click", closeMenue);
}
