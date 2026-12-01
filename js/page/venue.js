function loadCreateVenue() {
    document.getElementById("app").innerHTML =
        `
<h1>Opret venue</h1>

<form id="venue=form">

<label for="venue=name">Navn</label>
<input type="text" id="venue=name" required>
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
}