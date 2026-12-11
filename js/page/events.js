function renderEvents() {
    document.getElementById("app").innerHTML = `
    <div class="overview">
        <h1 class="title-rim">Billetter og events</h1>

        <details class="admin-panel admin-only">
            <summary>Opret et event</summary>
            <form id="create-event">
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

        <section class="overview-infobox">
            <p>Her finder du alle kommende events ...</p>
        </section>

        <table class="overview-table">
            <thead>
                <tr>
                    <th>Event</th>
                    <th>Dato</th>
                    <th>Venue</th>
                    <th>Tema</th>
                    <th>Billetter</th>
                    <th class="admin-only"></th>
                </tr>
            </thead>
            <tbody id="all-events"></tbody>
        </table>
    </div>
    `;
    document.getElementById("create-event")
        .addEventListener("submit", saveEvent);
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
    const events = await apiGet(`${baseApiUrl}/event`);

    document.getElementById("all-events").innerHTML = events
        .map(event => `
            <tr>
                <td>${event.title}</td>
                <td>${new Date(event.startTime).toLocaleString("da-DK", {
            dateStyle: "long", timeStyle: "short"
        })}</td>
                <td>${event.venue
            ? `<span class="overview-link" onclick="location.hash = '#venue/${event.venue.id}'">${event.venue.name}</span>`
            : "Ingen venue"}</td>
                <td>${event.eventType
            ? `<span class="overview-link" onclick="location.hash = '#theme/${event.eventType.id}'">${event.eventType.title}</span>`
            : "Intet tema"}</td>
                <td>${renderTicketLink(event)}</td>
                <td class="admin-only">
                    <button type="button" onclick="loadEditEvent(${event.id})">Rediger</button>
                </td>
            </tr>
        `)
        .join("");
}

async function loadEvents() {
    renderEvents();

    //Henter typer og venues
    const types = await apiGet(`${baseApiUrl}/eventtype`);
    const venues = await apiGet(`${baseApiUrl}/venues`);

    //Putter dem ind i dropdown
    document.getElementById("eventType").innerHTML = eventTypeOptions(types);

    document.getElementById("venue").innerHTML = venues
        .map(v => `<option value="${v.id}">${v.name}</option>`)
        .join("");
    await displayEvents();
}

async function loadEditEvent(id) {

    const event = await apiGet(`${baseApiUrl}/event/${id}`);
    const types = await apiGet(`${baseApiUrl}/eventtype`);
    const venues = await apiGet(`${baseApiUrl}/venues`);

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
