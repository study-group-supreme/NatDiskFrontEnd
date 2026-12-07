//Viser textblock
function renderBlock(block) {
    return `
        <section id="block-${block.id}">
            <p style="white-space: pre-line">${block.text}</p>
            <button class="admin-only" onclick="startEdit(${block.id})">Rediger</button>
            <button class="admin-only" onclick="removeTextBlock(${block.id})">Slet tekst</button>
        </section>`;
}

//Redigeringsside for textblock
function startEdit(id) {
    const section = document.getElementById(`block-${id}`);
    const text = section.querySelector("p").textContent;

    section.innerHTML = `
        <textarea id="text-${id}" rows="8" cols="80"></textarea>
        <button onclick="saveBlock(${id})">Gem</button>
        <button onclick="loadHome()">Annuller</button>`;

    document.getElementById(`text-${id}`).value = text;
}

//Gemmer redigering
async function saveBlock(id) {
    const text = document.getElementById(`text-${id}`).value;
    await apiPut(`${baseApiUrl}/textblock/put/${id}`, {text});
    loadHome();
}

//Viser home/newsletter
function renderHome(blocks) {
    //Tilføj-knap hvis der ingen tekstblokke er
    const items = blocks.length === 0
        ? `<button onclick="startAddHome()">Tilføj ny tekst</button>
           <div id="home-add"></div>`
        : blocks.map(block => renderBlock(block)).join("");

    document.getElementById("app").innerHTML = `
        <h2 id="newsletter-title">Tilmeld dig vores medlemsdatabase, og få invitationerne i tide!</h2>

        <form id="newsletter-form">
            <label for="name">Fulde navn</label>
            <input type="text" id="name" name="name" required>

            <label for="zip">Postnummer</label>
            <input type="text" id="zip" name="zip" required>

            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>

            <label for="phone">Telefon (valgfrit)</label>
            <input type="tel" id="phone" name="phone">

            <button type="submit">Indsend</button>
        </form>

        ${items}
    `;

    document.getElementById("newsletter-form")
        .addEventListener("submit", createNewsletterReceiver);
}

//Viser tilføj-formular
function startAddHome() {
    document.getElementById("home-add").innerHTML = `
        <textarea id="home-new-text" rows="8" cols="80" placeholder="Ny tekst"></textarea>
        <button onclick="saveNewHome()">Gem</button>
        <button onclick="loadHome()">Annuller</button>`;
}

//Gemmer ny tekstblok på forsiden
async function saveNewHome() {
    const text = document.getElementById("home-new-text").value;

    if (!text.trim()) {
        alert("Teksten skal udfyldes!");
        return;
    }

    const result = await apiPost(`${baseApiUrl}/textblock/post`, {
        text,
        page: {id: 2}
    });

    if (result === null) {
        alert("Kunne ikke tilføje tekst");
        return;
    }
    loadHome();
}

async function removeTextBlock(id) {
    if (!confirm("Slet denne block?")) return;
    try {
        const result = await apiDelete(`${baseApiUrl}/textblock/delete/${id}`);
        if (result && result.error) {
            alert("Kunne ikke slette " + result.error);
            return;
        }
        loadHome();
    } catch (error) {
        alert("Kunne ikke slette: " + error.message);
    }
}

//Tilmelder til nyhedsbrev
async function createNewsletterReceiver(event) {
    event.preventDefault();
    const form = event.target;

    const receiver = {
        name: document.getElementById("name").value,
        zip: document.getElementById("zip").value, // String, ikke Number
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value || null,
    };

    try {
        const created = await apiPost(`${baseApiUrl}/newsletter/post`, receiver);
        if (created === null) {
            alert("Kunne ikke tilmelde. Prøv igen.");
            return;
        }
        alert("Tak for din tilmelding!");
        form.reset();
    } catch (error) {
        console.error("Kunne ikke tilmelde:", error);
        alert("Kunne ikke tilmelde. Prøv igen.");
    }
}

//Henter alle textblocke med pageId 2
async function loadHome() {
    const blocks = await apiGet(`${baseApiUrl}/textblock/get?pageId=2`);
    renderHome(blocks);
}