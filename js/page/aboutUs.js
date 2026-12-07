async function loadAbout() {
    const [blocks, images] = await Promise.all([
        apiGet(baseApiUrl + "/textblock/get?pageId=3"),
        getPageImages(3)
    ]);
    renderAbout(blocks, images);
}

async function loadAboutEdit() {
    const blocks = await apiGet(baseApiUrl + "/textblock/get?pageId=3");
    renderAboutEdit(blocks);
}

function renderAbout(blocks, images) {
    const items = blocks.map(block => `
        <section>
            <h1>${block.title}</h1>
            <p>${block.text}</p>
            <button class="admin-only" type="button" onclick="loadAboutEdit()">Rediger</button>
        </section>
    `).join("");

    document.getElementById("app").innerHTML = `
    ${items}
    ${renderGallery(images)}
    `;
}

function renderAboutEdit(blocks) {
    const items = blocks.map(block => `
        <section>
            <label for="about-title-${block.id}">Overskrift</label>
            <input type="text" id="about-title-${block.id}" value="${block.title}">
            <label for="about-text-${block.id}">Tekst</label>
            <textarea id="about-text-${block.id}" rows="20" cols="80">${block.text}</textarea>
            <button onclick="saveAboutBlock(${block.id})">Gem</button>
        </section>    
    `).join("");

    document.getElementById("app").innerHTML = `
    ${items}
    `;
}

async function saveAboutBlock(id) {
    const title = document.getElementById(`about-title-${id}`).value;
    const text = document.getElementById(`about-text-${id}`).value;

    try {
        await apiPut(`${baseApiUrl}/textblock/put/${id}`, { title, text});
        alert("Gemt!");
        loadAbout();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message)
    }
}