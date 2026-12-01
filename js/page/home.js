//viser textblock
function renderBlock(block) {
    return `
        <section id="block-${block.id}">
            <p>${block.text}</p>
            <button onclick="startEdit(${block.id})">Rediger</button>
            <button onclick="removeTextBlock(${block.id})">Slet tekst</button>
        </section>`;
}
//Redigeringside for textblock
function startEdit(id) {
    const section = document.getElementById(`block-${id}`);
    const text = section.querySelector("p").textContent;

    section.innerHTML = `
        <textarea id="text-${id}" rows="8" cols="80"></textarea>
        <button onclick="saveBlock(${id})">Gem</button>
        <button onclick="loadHome()">Annuller</button>`;

    document.getElementById(`text-${id}`).value = text;
}
//Gemme redigering
async function saveBlock(id) {
    const text = document.getElementById(`text-${id}`).value;
    await apiPut(`http://localhost:8080/api/put/${id}`, { text });
    loadHome();
}
//Viser home/newsletter
function renderHome(blocks) {
    const items = blocks.map(block => renderBlock(block)).join("");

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
}
async function removeTextBlock(id) {
    if(!confirm("Slet denne block?")) return;
    try {
        const result = await apiDelete(`http://localhost:8080/api/delete/${id}`);
        if (result && result.error){
            alert("Kunne ikke slette " + result.error)
            return;
        }
        location.reload();
    } catch (error){
        alert("Kunne ikke slette: " + error.message)
    }
}
//Henter alle textblocke med pageid 2
async function loadHome() {
    const blocks = await apiGet("http://localhost:8080/api/get?pageId=2");
    renderHome(blocks);
}