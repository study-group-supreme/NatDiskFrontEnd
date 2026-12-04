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
            <td class="venue-link" onclick="loadVenueDetail(${venue.id})">${venue.name}</td>
            <td>${sizeLabel(venue.capacity)}</td>
            <td>${a.streetName} ${a.streetNumber}, ${a.city.zip} ${a.city.name}</td>
        </tr>`;
}

async function loadVenues() {
    const venues = await apiGet(`${baseApiUrl}/venues`);
    const rows = venues.map(venue => renderVenueRow(venue)).join("");

    document.getElementById("app").innerHTML = `
        <h1>Venues</h1>
        
        <details class="admin-panel admin-only">
            <summary>+ Opret venue</summary>
            <form id="venue-form">

            <label for="venue-name">Navn</label>
            <input type="text" id="venue-name" required>
            <label for="venue-capacity">Kapacitet</label>
            <input type="number" id="venue-capacity" min="1" required>
            <label for="venue-url">Hjemmeside</label>
            <input type="text" id="venue-url">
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
        
        <section class="infobox">
            <p>Vi har forskellige venues ...</p>
        </section>
        
        <table class="venue-table">
            <tr>
                <th>Venue</th>
                <th>Størrelse</th>
                <th>Adresse</th>
            </tr>
            ${rows}
        </table>
    `;


document.getElementById("venue-form").addEventListener("submit", createVenue);}

async function loadVenueDetail(id) {
    const app = document.getElementById("app");

    try {
        const venue = await apiGet(`${baseApiUrl}/venues/details/${id}`);
        const a = venue.address;
        app.innerHTML = `
    <button onclick="loadVenues()">Tilbage til venues</button>

    <section class="venue-hero">
        <h1>${venue.name}</h1>
        <p>${sizeLabel(venue.capacity)} venue, plads til ${venue.capacity}</p>
        <p>${a.streetName} ${a.streetNumber}, ${a.city.zip} ${a.city.name}</p>
        <p>${venue.description || "Ingen beskrivelse endnu."}</p>
        ${venue.venueUrl ? `<a href="${venue.venueUrl}" target="_blank">Besøg hjemmeside</a>` : ""}
    </section>

    <div class="venue-bottom">
        <div class="image-grid">
            <div class="placeholder">Billede</div>
            <div class="placeholder">Billede</div>
            <div class="placeholder">Billede</div>
            <div class="placeholder">Billede</div>
        </div>
        <aside class="upcoming">
            <h2>Kommende events</h2>
            <p>Kommer snart</p>
        </aside>
    </div>
`;
    } catch (error) {
        app.innerHTML = `<p>Kunne ikke finde venue.</p><button onclick="loadVenues()">Tilbage til venues</button>`;
    }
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

    const created = await apiPost(`${baseApiUrl}/venues`, venue, venue);
    const message = document.getElementById("venue-message");

    if (created) {
        message.textContent = `Venue "${created.name}" er oprettet (id ${created.id})`;
        event.target.reset();
    } else {
        message.textContent = "Kunne ikke oprette venue. Tjek felterne."
    }
}