async function loadAbout() {
    const [blocks, images] = await Promise.all([
        apiGet(baseApiUrl + `/textblock?pageId=${PAGE_IDS.about}`),
        getPageImages(PAGE_IDS.about)
    ]);
    renderAbout(blocks, images);
}

async function loadAboutEdit() {
    const blocks = await apiGet(baseApiUrl + `/textblock?pageId=${PAGE_IDS.about}`);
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
    ${renderGallery(images, { pageId: PAGE_IDS.about})}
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
        await apiPut(`${baseApiUrl}/textblock/${id}`, { title, text});
        alert("Gemt!");
        loadAbout();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message)
    }
}

// Placeholder until the customer picks a video: same clip as the home page background
const ABOUT_VIDEO_ID = "TrwTId8UZNk";

function renderAbout(blocks, images) {
    const items = blocks.map(block => `
        <section>
            <h2>${block.title}</h2>
            <p>${block.text}</p>
            <button class="admin-only" type="button" onclick="loadAboutEdit()">Rediger</button>
        </section>
    `).join("");

    document.getElementById("app").innerHTML = `
    <h1>Om os</h1>
    <div class="about-layout">
        <div class="about-text">
            ${items}
        </div>
        <div class="about-media">
            ${renderGallery(images, { pageId: PAGE_IDS.about })}
            <div class="about-video">
                <iframe src="https://www.youtube.com/embed/${ABOUT_VIDEO_ID}"
                        title="Natdisk video"
                        allow="encrypted-media; picture-in-picture"
                        allowfullscreen></iframe>
            </div>
        </div>
    </div>
    `;
}