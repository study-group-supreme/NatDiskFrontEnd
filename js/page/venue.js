/**
 * I guessed the thresholds, we can edit!
 * @param capacity
 * @returns {string}
 */
function sizeLabel(capacity) {
    if (capacity >= 1000) return "Stor";
    if (capacity >= 400) return "Mellem";
    return "Lille";
}

/**
 * One table row per venue
 * @param venue
 * @returns {string}
 */
function renderVenueRow(venue) {
    const a = venue.address;
    return `
        <tr>
            <td class="overview-link" onclick="location.hash = '#venue/${venue.id}'">${venue.name}</td>
            <td>${sizeLabel(venue.capacity)}</td>
            <td>${a.streetName} ${a.streetNumber}, ${a.city.zip} ${a.city.name}</td>
            <td class="admin-only">
                <button type="button" onclick="startEditVenue(${venue.id})">Rediger</button>
            </td>
        </tr>`;
}

async function loadVenues() {
    const venues = await apiGet(`${baseApiUrl}/venues`);
    const rows = venues.map(venue => renderVenueRow(venue)).join("");

    document.getElementById("app").innerHTML = `
        <div class="overview">
        <h1 class="title-rim">Venues</h1>
        
        <details class="admin-panel admin-only">
            <summary>+ Opret venue</summary>
            <form id="venue-form">

            <label for="venue-name">Navn</label>
            <input type="text" id="venue-name" required>
            <label for="venue-capacity">Kapacitet</label>
            <input type="number" id="venue-capacity" min="1" required>
            <label for="venue-url">Hjemmeside</label>
            <input type="url" id="venue-url">
            <label for="venue-street">Vejnavn</label>
            <input type="text" id="venue-street" required>
            <label for="venue-number">Husnummer</label>
            <input type="text" id="venue-number" required>
            <label for="venue-zip">Postnummer</label>
            <input type="text" id="venue-zip" required>
            <label for="venue-description">Beskrivelse</label>
            <textarea id="venue-description" rows="6"></textarea>
            
            <button type="submit">Opret</button>
        </form>
        <p id="venue-message"></p>
        </details>
        
        <details class="admin-panel admin-only">
                <summary>Arkiverede venues</summary>
                <div id="archived-venues"></div>
        </details>
        <section class="overview-infobox">
            <p>Vi har forskellige venues så forskellige festernes størrelse kan variere.
            Vores store venues har plads til op til 1000 deltagere, vores små venues har plads til under 400 og så er der det midt imellem.
            </p>
        </section>
        
        <table class="overview-table">
            <tr>
                <th>Venue</th>
                <th>Størrelse</th>
                <th>Adresse</th>
                <th class="admin-only"></th>
            </tr>
            ${rows}
        </table>
        </div>
    `;


    document.getElementById("venue-form").addEventListener("submit", createVenue);
    loadArchivedVenues();
}

async function loadVenueDetail(id) {
    const app = document.getElementById("app");

    try {
        const [venue, images, events] = await Promise.all([apiGet(`${baseApiUrl}/venues/${id}`), getVenueImages(id), apiGet(`${baseApiUrl}/event/venue/${id}`)]);
        const a = venue.address;
        app.innerHTML = `
    <button onclick="location.hash = '#venues'">Tilbage til venues</button>

    <div class="venue-detail">
        <section class="venue-info">
            <h1 class="title-rim">${venue.name}</h1>
            <p>${sizeLabel(venue.capacity)} venue, plads til ${venue.capacity}</p>
            <p>${a.streetName} ${a.streetNumber}, ${a.city.zip} ${a.city.name}</p>
            <p>${venue.description || "Ingen beskrivelse endnu."}</p>
            ${venue.venueUrl ? `<a href="${venue.venueUrl}" target="_blank">Besøg hjemmeside</a>` : ""}
            <button class="admin-only" onclick="startEditVenue(${venue.id})">Rediger venue</button>
            <button class="admin-only" onclick="archiveVenue(${venue.id})">Arkiver venue</button>
        </section>

        <div class="venue-gallery">
            ${renderGallery(images, {venueId: id})}
        </div>

        <aside class="venue-events">
            <h2>Kommende events</h2>
            ${renderVenueEvents(events)}
        </aside>
    </div>
`;
    } catch (error) {
        app.innerHTML = `<p>Kunne ikke finde venue.</p><button onclick="location.hash= '#venues'">Tilbage til venues</button>`;
    }
}

function renderVenueEvents(events) {
    if (events.length === 0) {
        return `<p>Ingen kommende events.</p>`
    }

    return events.map(event => `
        <div class="venue-event">
            <h3>${event.title}</h3>
            <p>${new Date(event.startTime).toLocaleString("da-DK", {
        dateStyle: "long", timeStyle: "short"
    })}</p>
            ${renderTicketLink(event)}
        </div>
    `).join("");
}

function renderTicketLink(event) {
    if (event.soldOut) {
        return `<p class="sold-out">Udsolgt</p>`
    }
    if (!event.ticketLink) {
        return "";
    }
    return `<a href="${event.ticketLink}" target="_blank" rel="noopener noreferrer" class="ticket-link">Køb billet</a>`;
}


async function createVenue(event) {
    event.preventDefault();

    /**
     * the object keys match the fields in CreateVenueDto exactly, including camelCase.
     * @type {{name: *, capacity: *, venueUrl: *, streetName: *, streetNumber: *, zip: *}}
     */
    const venue = {
        name: document.getElementById("venue-name").value,
        capacity: Number(document.getElementById("venue-capacity").value),
        venueUrl: document.getElementById("venue-url").value,
        streetName: document.getElementById("venue-street").value,
        streetNumber: document.getElementById("venue-number").value,
        zip: document.getElementById("venue-zip").value,
        description: document.getElementById("venue-description").value
    };

    const created = await apiPost(`${baseApiUrl}/venues`, venue);
    const message = document.getElementById("venue-message");

    if (created) {
        loadNavMenus();
        loadVenues();
    } else {
        message.textContent = "Kunne ikke oprette venue. Tjek felterne."
    }
}

async function startEditVenue(id) {
    const venue = await apiGet(`${baseApiUrl}/venues/${id}`);
    const a = venue.address;

    document.getElementById("app").innerHTML = `
        <h1>Rediger ${venue.name}</h1>
        <form id="edit-venue-form" data-id="${venue.id}">
            <label for="edit-venue-name">Navn</label>
            <input type="text" id="edit-venue-name" required>
            <label for="edit-venue-capacity">Kapacitet</label>
            <input type="number" id="edit-venue-capacity" min="1" required>
            <label for="edit-venue-url">Hjemmeside</label>
            <input type="url" id="edit-venue-url">
            <label for="edit-venue-street">Vejnavn</label>
            <input type="text" id="edit-venue-street" required>
            <label for="edit-venue-number">Husnummer</label>
            <input type="text" id="edit-venue-number" required>
            <label for="edit-venue-zip">Postnummer</label>
            <input type="text" id="edit-venue-zip" required>
            <label for="edit-venue-description">Beskrivelse</label>
            <textarea id="edit-venue-description" rows="6"></textarea>
            
            <button type="submit">Gem</button>
            <button type="button" onclick="goTo('#venue/${venue.id}')">Annuller</button>        </form>
        <p id="edit-venue-message"></p>`;

    document.getElementById("edit-venue-name").value = venue.name;
    document.getElementById("edit-venue-capacity").value = venue.capacity;
    document.getElementById("edit-venue-url").value = venue.venueUrl || "";
    document.getElementById("edit-venue-street").value = a.streetName;
    document.getElementById("edit-venue-number").value = a.streetNumber;
    document.getElementById("edit-venue-zip").value = a.city.zip;
    document.getElementById("edit-venue-description").value = venue.description || "";

    document.getElementById("edit-venue-form").addEventListener("submit", saveVenueEdit);
}

async function saveVenueEdit(event) {
    event.preventDefault();

    const id = event.target.dataset.id;

    const venue = {
        name: document.getElementById("edit-venue-name").value,
        capacity: Number(document.getElementById("edit-venue-capacity").value),
        venueUrl: document.getElementById("edit-venue-url").value,
        streetName: document.getElementById("edit-venue-street").value,
        streetNumber: document.getElementById("edit-venue-number").value,
        zip: document.getElementById("edit-venue-zip").value,
        description: document.getElementById("edit-venue-description").value
    };

    try {
        await apiPut(`${baseApiUrl}/venues/${id}`, venue);
        loadNavMenus();
        goTo(`#venue/` + id);
    } catch (error) {
        document.getElementById("edit-venue-message").textContent = "Kunne ikke gemme: " + error.message;
    }
}

async function archiveVenue(id) {
    if (!confirm("Er du sikker på, at du vil arkivere denne venue?")) return;

    try {
        await apiPut(`${baseApiUrl}/venues/${id}/active?active=false`);
        loadNavMenus();   // the dropdown should lose it too
        loadVenues();
    } catch (error) {
        alert("Kunne ikke arkivere: " + error.message);
    }
}

async function loadArchivedVenues() {
    const archived = await apiGet(`${baseApiUrl}/venues?active=false`);

    document.getElementById("archived-venues").innerHTML = archived.length === 0 ? `<p>Ingen arkiverede venues.</p>` : archived.map(venue => `
            <p>
                ${venue.name}
                <button onclick="restoreVenue(${venue.id})">Genaktiver</button>
            </p>`).join("");
}

async function restoreVenue(id) {
    try {
        await apiPut(`${baseApiUrl}/venues/${id}/active?active=true`);
        loadNavMenus();
        loadVenues();
    } catch (error) {
        alert("Kunne ikke genaktivere: " + error.message);
    }
}