// Temporary test data. Same shape as the JSON from the backend (Venue -> address -> city).
// Removed in step 3, when we fetch from GET /api/venues instead.
const testVenues = [
    {
        id: 1, name: "Vega", capacity: 1500, venueUrl: "https://vega.dk", active: true,
        address: { streetName: "Enghavevej", streetNumber: "40",
            city: { zip: "1674", name: "København V" } }
    },
    {
        id: 2, name: "Pumpehuset", capacity: 600, venueUrl: "https://pumpehuset.dk", active: true,
        address: { streetName: "Studiestræde", streetNumber: "52",
            city: { zip: "1554", name: "København V" } }
    },
    {
        id: 3, name: "Train", capacity: 250, venueUrl: "https://train.dk", active: true,
        address: { streetName: "Toldbodgade", streetNumber: "6",
            city: { zip: "8000", name: "Aarhus C" } }
    }
];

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
            <td><a href="${venue.venueUrl}" target="_blank">${venue.name}</a></td>
            <td>${sizeLabel(venue.capacity)}</td>
            <td>${a.streetName} ${a.streetNumber}, ${a.city.zip} ${a.city.name}</td>
        </tr>`;
}

function loadVenues() {
    const rows = testVenues.map(venue => renderVenueRow(venue)).join("");

    document.getElementById("app").innerHTML = `
        <h1>Venues</h1>
        
        <details class="admin-panel">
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
        zip: document.getElementById("venue-zip").value
    };

    const created = await apiPost("http://localhost:8080/api/venues", venue);
    const message = document.getElementById("venue-message");

    if (created) {
        message.textContent = `Venue "${created.name}" er oprettet (id ${created.id})`;
        event.target.reset();
    } else {
        message.textContent = "Kunne ikke oprette venue. Tjek felterne."
    }
}