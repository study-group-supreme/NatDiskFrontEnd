function renderFAQ(blocks) {
    const items = blocks.map(block => `
        <details>
            <summary>${block.title}</summary>
            <p>${block.text}</p>
        </details>
    `).join("");

    document.getElementById("app").innerHTML = `
        <h1>FAQ</h1>
        ${items}
    `;
}

async function loadFaq() {
    const blocks = await apiGet("http://localhost:8080/api/get?pageId=1");
    renderFAQ(blocks);
}