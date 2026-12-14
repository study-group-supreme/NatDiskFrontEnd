/**
 * Fills the Temaer and Venues dropdowns in the navbar.
 * "Oversigt" on top, then one link per item.
 * Plain hash links: the router does the rest (#theme/3, #venue/3).
 */

async function loadNavMenus() {
    try {
        const themes = await apiGet(`${baseApiUrl}/eventtype`);
        const venues = await apiGet(`${baseApiUrl}/venues`);

        document.getElementById("theme-menu").innerHTML =
            `<a href="#themes" class="menu-overview">Oversigt</a>`
            +
            themes.map(theme =>
                `<a href="#theme/${theme.id}">${theme.title}</a>`
            ).join("");

        document.getElementById("venue-menu").innerHTML =
            `<a href="#venues" class="menu-overview">Oversigt</a>`
            +
            venues.map(venue =>
                `<a href="#venue/${venue.id}">${venue.name}</a>`
            ).join("");
    } catch (error) {
        console.error("Kunne ikke hente menuer", error);
    }
}