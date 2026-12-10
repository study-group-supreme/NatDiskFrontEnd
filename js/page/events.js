function renderEvents() {
    document.getElementById("app").innerHTML = `
<details class="admin-panel admin-only">
<summary>Opret et event</summary>
    <form class="admin-only" id="create-event">
    <label for="title">Title</label>
    <input type="text" id="title" name="title" required>
    <label for="description">Beskrivelse</label>
    <input type="text" id="description" name="description" required>
    <label for="startTime">Start tidspunkt</label>
    <input type="datetime-local" id="startTime" name="startTime" required>
    <label for="venue">Vælg en venue</label>
    <select id="venue" name="venue"></select>
    <label for="eventType">Vælg et tema</label>
    <select id="eventType" name="eventType"></select>
    <label for="ticketLink">Link til billet</label>
    <input type="url" id="ticketLink" name="ticketLink">
    
   <button type="submit">Opret</button>
   </form>
   </details>
   <h1>Alle events</h1>
   <div id="all-events"></div>
`
    document.getElementById("create-event")
        .addEventListener("submit", saveEvent)
}

async function saveEvent(event) {
    //Stopper at siden genindlæses
    event.preventDefault();

    const body = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        startTime: document.getElementById("startTime").value,
        ticketLink: document.getElementById("ticketLink").value,
        isSoldOut: false,
        eventTypeId: readEventTypeId(),
        venueId: Number(document.getElementById("venue").value)
    };

    const result = await apiPost(`${baseApiUrl}/event`, body);

    if (result === null) {
        alert("Kunne ikke oprette eventet");
        return;
    }
    alert("Event oprettet");
    loadEvents();
}

async function displayEvents() {
    const events = await apiGet(`${baseApiUrl}/event/get`);

    document.getElementById("all-events").innerHTML = events
        .map(event => `
            <div>
                <h1>${event.title}</h1>
                <h3>${event.description}</h3>
                <p>Starttidspunkt</p>
                <p>${event.startTime}</p>
                <p>Link til billetter</p>
                <p>${event.ticketLink}</p>
               <p>Venue: ${event.venue ?
            `<span class="venue-link" onclick="location.hash='#venue/${event.venue.id}'">${event.venue.name}</span>`
            : "Ingen venue"}</p>
            <p>Tema: ${event.eventType ? `<span class="theme-link" onclick="location.hash='#theme/${event.eventType.id}'">${event.eventType.title}</span>` : "Intet tema"}</p>
                <button type="button" class=" admin-only" onclick="loadEditEvent(${event.id})">Rediger</button>
            </div>
        `)
        .join("");
}

async function loadEvents() {
    renderEvents();

    //Henter typer og venues
    const types = await apiGet(`${baseApiUrl}/eventtype/get`);
    const venues = await apiGet(`${baseApiUrl}/venues/true`);

    //Putter dem ind i dropdown
    document.getElementById("eventType").innerHTML = eventTypeOptions(types);

    document.getElementById("venue").innerHTML = venues
        .map(v => `<option value="${v.id}">${v.name}</option>`)
        .join("");
    await displayEvents();
}

async function loadEditEvent(id) {

    const event = await apiGet(`${baseApiUrl}/event/get/${id}`);
    const types = await apiGet(`${baseApiUrl}/eventtype/get`);
    const venues = await apiGet(`${baseApiUrl}/venues/true`);

    renderEditEvent(event, types, venues);

}

function renderEditEvent(event, types, venues) {
    document.getElementById("app").innerHTML = `
    <h1>Rediger event</h1>
    <form class="admin-only" id="edit-event">
    <label for="title">Titel</label>
    <input type="text" id="title" name="title" required>
    <label for="description">Beskrivelse</label>
    <textarea id="description" name="description" rows="6" required></textarea>
    <label for="startTime">Start tidspunkt</label>
    <input type="datetime-local" id="startTime" name="startTime" required>
    <label for="eventType">Tema</label>
    <select id="eventType" name="eventType"></select>
    <label for="venue">Vælg en venue</label>
    <select id="venue" name="venue"></select>
    <label for="ticketLink">Link til billet</label>
    <input type="url" id="ticketLink" name="ticketLink">
    <label for="soldOut">Udsolgt</label>
    <input type="checkbox" id="soldOut">
    <button type="submit">Gem ændringer</button>
    <button type="button" id="cancel-edit">Annuller</button>
    <button type="button" id="delete-event">Slet</button>
</form>
    `;

    document.getElementById("eventType").innerHTML = eventTypeOptions(types);


    document.getElementById("venue").innerHTML = venueOptions(venues);

    document.getElementById("edit-event")
        .addEventListener("submit", (e) => saveEditedEvent(e, event.id));

    document.getElementById("cancel-edit")
        .addEventListener("click", loadEvents);

    document.getElementById("delete-event").addEventListener("click", () => removeEvent(event.id));


    document.getElementById("title").value = event.title;
    document.getElementById("description").value = event.description;
    document.getElementById("startTime").value = event.startTime.slice(0, 16);
    document.getElementById("eventType").value = event.eventType?.id ?? "";
    document.getElementById("venue").value = event.venue.id;
    document.getElementById("ticketLink").value = event.ticketLink;
    document.getElementById("soldOut").checked = event.soldOut;


}

async function saveEditedEvent(e, id) {
    e.preventDefault();

    const body = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        startTime: document.getElementById("startTime").value,
        ticketLink: document.getElementById("ticketLink").value,
        isSoldOut: document.getElementById("soldOut").checked,
        eventTypeId: readEventTypeId(),
        venueId: Number(document.getElementById("venue").value)
    };

    try {
        await apiPut(`${baseApiUrl}/event/${id}`, body);
        loadEvents();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message);
    }
}

function eventTypeOptions(types) {
    return `<option value="">Intet tema</option>` +
        types.map(t => `<option value="${t.id}">${t.title}</option>`).join("");
}

function venueOptions(venues) {
    return venues.map(v =>
        `<option value="${v.id}">${v.name}</option>`
    ).join("");
}

function readEventTypeId() {
    const value = document.getElementById("eventType").value;
    return value === "" ? null : Number(value);
}

async function removeEvent(id) {
    if (!confirm("Slet dette event?")) return;
    try {
        const result = await apiDelete(`${baseApiUrl}/event/${id}`);
        if (result && result.error) {
            alert("Kunne ikke slette " + result.error);
            return;
        }
        loadEvents();
    } catch (error) {
        alert("Kunne ikke slette: " + error.message);
    }
}
