const header = document.querySelector("header");

async function addHeader() {
    const response = await fetch("header.html");
    const headerHtml = await response.text();

    header.innerHTML = headerHtml;
}

addHeader();