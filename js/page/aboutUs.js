async function loadAbout() {
    const blocks = await apiGet(baseApiUrl + "/get?pageId=3");
    renderAbout(blocks);
}

function renderAbout(blocks) {
    const items = blocks.map(block => `
    <section>
        <h1>${block.title}</h1>
        <p>${block.text}</p>
    </section>
    `).join("");

    document.getElementById("app").innerHTML = `
    ${items}
    `;
}