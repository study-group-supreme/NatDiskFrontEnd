//Bygger faq
function renderFAQ(blocks) {
    //Én details pr. tekstblok
    const items = blocks.map(block => `
        <details>
            <summary>${block.title}</summary>
            <div id="faq-body-${block.id}">
                <p>${block.text}</p>
                <button class="admin-only" onclick="startEditFaq(${block.id})">Rediger</button>
                <button class="admin-only" onclick="removeTextBlock(${block.id})">Slet tekst</button>
            </div>
        </details>
    `).join("");

    //Tegner siden
    document.getElementById("app").innerHTML = `
    <h1>FAQ</h1>
    <details class="admin-only admin-panel">
        <summary>+ Tilføj spørgsmål</summary>
        <input type="text" id="new-title" placeholder="Nyt spørgsmål" size="60">
        <textarea id="new-text" rows="8" cols="80" placeholder="Ny tekst"></textarea>
        <button type="button" onclick="saveNewFaq()">Gem</button>
    </details>
    ${items}
`;
}

//Komme ind på redigerings page
function startEditFaq(id) {
    const body = document.getElementById(`faq-body-${id}`);
    const title = body.closest("details").querySelector("summary").textContent;
    const text = body.querySelector("p").textContent;

    //Viser inputfelter
    body.innerHTML = `
        <input type="text" id="faq-title-${id}" size="60">
        <textarea id="faq-text-${id}" rows="8" cols="80"></textarea>
        <button onclick="saveFaqBlock(${id})">Gem</button>
        <button onclick="loadFaq()">Annuller</button>`;

    document.getElementById(`faq-title-${id}`).value = title;
    document.getElementById(`faq-text-${id}`).value = text;
}

//Gemme redigering
async function saveFaqBlock(id) {
    const title = document.getElementById(`faq-title-${id}`).value;
    const text = document.getElementById(`faq-text-${id}`).value;
    try {
        await apiPut(`${baseApiUrl}/textblock/put/${id}`, {title, text});
        location.reload();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message);
    }
}

//Slette tekstblok
async function removeTextBlock(id) {
    if (!confirm("Slet denne block?")) return;
    try {
        const result = await apiDelete(`${baseApiUrl}/textblock/delete/${id}`);
        if (result && result.error) {
            alert("Kunne ikke slette " + result.error);
            return;
        }
        location.reload();
    } catch (error) {
        alert("Kunne ikke slette: " + error.message);
    }
}

//Viser tilføj-formular
function startAddFaq() {
    const box = document.getElementById("faq-add");
    if (box.innerHTML.trim() !== "") {
        box.innerHTML = "";
        return;
    }
}

//Gemmer ny tekstblok
async function saveNewFaq() {
    const title = document.getElementById("new-title").value;
    const text = document.getElementById("new-text").value;

    if (!title.trim() || !text.trim()) {
        alert("Både spørgsmål og tekst skal udfyldes!");
        return;
    }

    const result = await apiPost(`${baseApiUrl}/textblock/post`, {
        title, text,
        page: {id: PAGE_IDS.faq}
    });

    if (result === null) {
        alert("Kunne ikke tilføje tekst");
        return;
    }
    location.reload();
}

//Viser faq siden
async function loadFaq() {
    const blocks = await apiGet(`${baseApiUrl}/textblock/get?pageId=${PAGE_IDS.faq}`);
    renderFAQ(blocks);
}