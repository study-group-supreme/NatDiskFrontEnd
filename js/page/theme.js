
function toEmbedUrl(url) {
    if (url.includes("/embed/")) return url;
    return url.replace("open.spotify.com/", "open.spotify.com/embed/");
}

function renderPlaylist(playlistUrl) {
    if (!playlistUrl) return "";
    return `
        <iframe style="border-radius:12px"
                src="${toEmbedUrl(playlistUrl)}"
                width="100%" height="352" frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"></iframe>`;
}
/**
 * Same pattern as loadVenueRow and loadVenues in venue.js
 */
function renderThemeRow(theme) {
    return `
        <tr>
            <td class="overview-link" onclick="location.hash = '#theme/${theme.id}'">${theme.title}</td>
            <td>${theme.description}</td>
            <td class="admin-only">
                <button type="button" onclick="loadEditTheme(${theme.id})">Rediger</button>
                <button type="button" onclick="deactivateTheme(${theme.id})">Slet</button>
            </td>
        </tr>
    `;
}

async function loadThemes() {
    const themes = await apiGet(`${baseApiUrl}/eventtype`);
    const rows = themes.map(theme => renderThemeRow(theme)).join("");
    /**
     * admin-only hides create form unless logged in, as per css rule
     * details/summary is the fold-out button same as on venues
     */
    document.getElementById("app").innerHTML = `
        <div class="overview">
            <h1>Temaer</h1>

            <details class="admin-panel admin-only">
                <summary>+ Opret tema</summary>
                <form id="theme-form">
                    <label for="theme-title">Titel</label>
                    <input type="text" id="theme-title" required>
                    <label for="theme-description">Beskrivelse</label>
                    <textarea id="theme-description" rows="6" required></textarea>
                    <label for="theme-playlist">Spotify playliste (link)</label>
                    <input type="url" id="theme-playlist">
                    <button type="submit">Opret</button>
                </form>
                <p id="theme-message"></p>
            </details>

            <section class="overview-infobox">
                <p>Vores temaer ...</p>
            </section>

            <table class="overview-table">
                <thead>
                    <tr>
                        <th style="width: 30%">Tema</th>
                        <th>Beskrivelse</th>
                        <th class="admin-only" style="width: 20%"></th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>`;

    document.getElementById("theme-form").addEventListener("submit", createTheme);
}

async function createTheme(event) {
    event.preventDefault();

    const theme = {
        title: document.getElementById("theme-title").value,
        description: document.getElementById("theme-description").value,
        playlistUrl: document.getElementById("theme-playlist").value
    };

    const created = await apiPost(`${baseApiUrl}/eventtype`, theme);

    if (created) {
        loadNavMenus();
        loadThemes();
    } else {
        document.getElementById("theme-message").textContent =
            "Kunne ikke oprette tema. Er du logget ind, og findes titlen allerede?";
    }
}

async function loadThemeDetail(id) {
    const app = document.getElementById("app");

    try {
        const [theme, images] = await Promise.all([
            apiGet(`${baseApiUrl}/eventtype/${id}`),
            getEventTypeImages(id)
            ]);
        app.innerHTML = `
                <button onclick="location.hash='#themes'">Tilbage til temaer</button>
                <button type="button" class="admin-only" onclick="loadEditTheme(${theme.id})">Rediger</button>
                <button type="button" class="admin-only" onclick="deactivateTheme(${theme.id})">Slet</button>
                <h1>${theme.title}</h1>
                <section><p>${theme.description}</p></section>
                ${renderPlaylist(theme.playlistUrl)}
                ${renderGallery(images, { eventTypeId: id})}
            `;
    } catch (error) {
        app.innerHTML = `<p>Kunne ikke finde tema.</p><button onclick="location.hash='#themes'">Tilbage til temaer</button>`;
    }
}

async function loadEditTheme(id) {
    const theme = await apiGet(`${baseApiUrl}/eventtype/${id}`);
    renderEditTheme(theme);
}

function renderEditTheme(theme) {
    document.getElementById("app").innerHTML = `
    <h1>Rediger tema</h1>
    <form class="admin-only" id="edit-theme">
    <label for="title">Titel</label>
    <input type="text" id="title" name="title" required>
    <label for="description">Beskrivelse</label>
    <textarea id="description" name="description" required rows="6"></textarea>
    <label for="playlistUrl">Spotify Playlist link</label>
    <input type="url" id="playlistUrl" name="playlistUrl">
    <button type="submit">Gem ændringer</button>
    <button type="button" id="cancel-edit">Annuller</button>
</form>
    `;

    document.getElementById("edit-theme")
        .addEventListener("submit", (e) => saveEditedTheme(e, theme.id));

    document.getElementById("cancel-edit")
        .addEventListener("click", loadThemes);

    document.getElementById("title").value = theme.title;
    document.getElementById("description").value = theme.description;
    document.getElementById("playlistUrl").value = theme.playlistUrl;
}

async function saveEditedTheme(e, id) {
    e.preventDefault();

    const body = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        playlistUrl: document.getElementById("playlistUrl").value
    };

    try {
        await apiPut(`${baseApiUrl}/eventtype/${id}`, body);
        loadNavMenus();
        loadThemes();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message);
    }
}

/**
 * "Slet" can be clicked from the list (#themes#) or the detail page (#theme/3)
 * Setting location.hash only redraws if the hash CHANGES (hashchange event),
 * so on #themes we redraw ourselves, otherwise let the router do it
 * TODO: this could be a helper method in the router.js at some point. let's discuss!
 * @param id
 * @returns {Promise<void>}
 */
async function deactivateTheme(id) {
    if (!confirm("Er du sikker på, at du vil slette dette tema?")) return;

    try {
        await apiPut(`${baseApiUrl}/eventtype/${id}/deactivate`);
        loadNavMenus();
        // TODO: this could be a helper method in the router.js at some point. let's discuss!
        if (location.hash === "#themes") loadThemes();   // already on the list: just redraw
        else location.hash = "#themes";                  // on #theme/3: the router draws the list
    } catch (error) {
        alert("Kunne ikke slette: " + error.message);
    }
}