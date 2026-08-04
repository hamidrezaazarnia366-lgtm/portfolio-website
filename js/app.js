console.log("script loaded");
const dashboard = document.getElementById("dashboard");
const projects = document.getElementById("projects");
const content = document.getElementById("content");
const Customer = document.getElementById("Customer");
async function loadPage(page) {
  console.log("loadPage:", page);

  try {
    const response = await fetch(`/doshboard/${page}.html`);

    console.log("status:", response.status);

    const html = await response.text();
    console.log(html);
    content.innerHTML = html;
  } catch (err) {
    console.error(err);
  }
}

loadPage("Customer");

projects.addEventListener("click", function () {
  loadPage("projects");
});
Customer.addEventListener("click", function () {
  loadPage("Customer");
});
