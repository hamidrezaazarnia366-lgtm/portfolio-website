console.log("script loaded");

const content = document.getElementById("content");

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

loadPage("projects");
