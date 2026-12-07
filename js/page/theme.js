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
    const themes = await apiGet(`${baseApiUrl}/eventtype/get`);
    const cards = themes.map(theme => renderThemeCard(theme)).join("");

    document.getElementById("app").innerHTML = `
        <h1>Temaer</h1>
        <div id="theme-list">${cards}</div>
    `
}