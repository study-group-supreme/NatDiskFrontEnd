function loadCreateVenue() {
    document.getElementById("app").innerHTML =
        `
<h1>Opret venue</h1>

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