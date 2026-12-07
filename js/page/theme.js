/**
 * Same pattern as loadVenueRow and loadVenues in venue.js
 * @param theme
 * @returns {string}
 */
function renderThemeCard(theme) {
    return `
    <section class="theme-card">
        <h2>${theme.title}</h2>
        <p>${theme.description}</p>
    </section>
    `
}

async function loadThemes() {
    const themes = await apiGet(`$(baseApiUrl)/eventType/get`);
    const cards = theme.map(theme => renterThemeCard(theme)).join("");

    document.getElementById("app").innerHTML = `
        <h1>Temaer</h1>
        <div id="theme-list">$(cards)</div>
    `
}