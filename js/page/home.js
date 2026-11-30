function renderHome(blocks) {
    const items = blocks.map(block => `
<form id="newsletter-form">
            <h2 id="newsletter-title">Tilmeld dig vores medlemsdatabase, og få invitationerne i tide!</h2>
<label for="name">Fulde navn</label>
<input type="text", id="name" name="name" required>
<label for="zip">Postnummer</label>
<input type="text" id="zip" name="zip" required>
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>
            <label for="phone">Telefon(Ikke nødvendig)</label>
            <input type="tel" id="phone" name="phone">
            <button type="submit">Indsend</button>

        <section>
            <p>${block.text}</p>
        </section>
    `).join("");

    document.getElementById("app").innerHTML = items;
}

async function loadHome() {
    const blocks = await apiGet("http://localhost:8080/api/get?pageId=2");
    renderHome(blocks);
}