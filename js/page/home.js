//Viser textblock
function renderBlock(block) {
    return `
        <section id="block-${block.id}">
            <p>${block.text}</p>
            <button class="admin-only" onclick="startEdit(${block.id})">Rediger</button>
            <button class="admin-only" onclick="removeTextBlock(${block.id})">Slet tekst</button>
        </section>`;
}

//Redigeringsside for textblock
function startEdit(id) {
    const section = document.getElementById(`block-${id}`);
    const text = section.querySelector("p").textContent;

    section.innerHTML = `
    <div class="admin-form">
        <textarea id="text-${id}" rows="8"></textarea>
        <div class="admin-form-buttons">
            <button type="button" onclick="saveBlock(${id})">Gem</button>
            <button type="button" onclick="loadHome()">Annuller</button>
        </div>
    </div>`;

    document.getElementById(`text-${id}`).value = text;
}

//Gemmer redigering
async function saveBlock(id) {
    const text = document.getElementById(`text-${id}`).value;
    await apiPut(`${baseApiUrl}/textblock/${id}`, {text});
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
    <iframe id="bg-video"
        src="https://www.youtube.com/embed/TrwTId8UZNk?autoplay=1&mute=1&loop=1&playlist=TrwTId8UZNk&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1"
        title="Baggrundsvideo"
        frameBorder="0"
        allow="autoplay; encrypted-media">
    </iframe>

    <h2 class="homepageHead title-rim" id="newsletter-title">
        Tilmeld dig vores medlemsdatabase, og få invitationerne i tide!
    </h2>

    <button class="newsletter-button" onclick="scrollToNewsletter()">
        Tilmeld medlemsdatabase
    </button>

    <div class="textblockHome">${items}</div>

    <section id="newsletter-section">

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
    </section>
`;

    document.getElementById("newsletter-form")
        .addEventListener("submit", createNewsletterReceiver);
}

//Viser tilføj-formular
function startAddHome() {
    document.getElementById("home-add").innerHTML = `
    <div class="admin-form">
        <textarea id="home-new-text" rows="8" placeholder="Ny tekst"></textarea>
        <div class="admin-form-buttons">
            <button type="button" onclick="saveNewHome()">Gem</button>
            <button type="button" onclick="loadHome()">Annuller</button>
        </div>
    </div>`;
}

//Gemmer ny tekstblok på forsiden
async function saveNewHome() {
    const text = document.getElementById("home-new-text").value;

    if (!text.trim()) {
        alert("Teksten skal udfyldes!");
        return;
    }

    const result = await apiPost(`${baseApiUrl}/textblock`, {
        text,
        page: {id: 2}
    });

    if (result === null) {
        alert("Kunne ikke tilføje tekst");
        return;
    }
    updateUi();
}

async function removeTextBlock(id) {
    if (!confirm("Slet denne block?")) return;
    try {
        const result = await apiDelete(`${baseApiUrl}/textblock/${id}`);
        if (result && result.error) {
            alert("Kunne ikke slette " + result.error);
            return;
        }
       updateUi();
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
        zip: document.getElementById("zip").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value || null,
    };

    try {
        const created = await apiPost(`${baseApiUrl}/newsletter`, receiver);
        if (created === null) {
            alert("Kunne ikke tilmelde. Prøv igen.");
            return;
        }
        alert("Tak for din tilmelding! " + "Der er blevet sendt en bekræftelses mail til " + receiver.email);
        form.reset();
    } catch (error) {
        alert("Kunne ikke tilmelde. Prøv igen.");
    }
}
function scrollToNewsletter() {
    document.getElementById("newsletter-form").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

//Henter alle textblocke med pageId 2
async function loadHome() {
    const blocks = await apiGet(`${baseApiUrl}/textblock?pageId=${PAGE_IDS.home}`);
    renderHome(blocks);
}