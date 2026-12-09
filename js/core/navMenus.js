/**
 * Fills the Temaer and Venues dropdowns in the navbar.
 * "Oversigt" on top, then one link per item
 */

async function loadNavMenus() {
    try {
        const themes = await apiGet(`${baseApiUrl}/eventtype/get`);
        const venues = await apiGet(`${baseApiUrl}/venues`);

        document.getElementById("theme-menu").innerHTML =
            `<a href="#themes" class="menu-overview" onclick="loadThemes()">Oversigt</a>`
            +
            themes.map(theme =>
                `<a href="#themes" onclick="openThemeDetail(event, ${theme.id})">${theme.title}</a>`
            ).join("");

        document.getElementById("venue-menu").innerHTML =
            `<a href="#venues" class="menu-overview" onclick="loadVenues()">Oversigt</a>`
            +
            venues.map(venue =>
                `<a href="#venues" onclick="openVenueDetail(event, ${venue.id})">${venue.name}</a>`
            ).join("");
    } catch (error) {
        console.error("Kunne ikke hente menuer", error);
    }
}

function openThemeDetail(event, id) {
    event.preventDefault();         // don't follow the href
    history.pushState(null, "", "#themes"); // set the URL, router stays quiet
    loadThemeDetail(id);
}

function openVenueDetail(event, id) {
    event.preventDefault();
    history.pushState(null, "", "#venues");
    loadVenueDetail(id);
}